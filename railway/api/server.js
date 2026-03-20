const http = require("http");
const { URL } = require("url");

const DEFAULT_MODEL = process.env.OLLAMA_CONVERSATION_MODEL || "llama3.2:latest";
const MODEL_FALLBACKS = String(
    process.env.OLLAMA_CONVERSATION_MODEL_FALLBACKS || "llama3.2:latest,deepseek-r1:latest"
)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
const MAX_HISTORY_ITEMS = 10;
const MAX_OUTPUT_TOKENS = 120;
const OLLAMA_TIMEOUT_MS = Number(process.env.OLLAMA_TIMEOUT_MS || 12000);
const OLLAMA_BASE_URL = String(process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434").replace(/\/+$/, "");
const OLLAMA_CHAT_URL = process.env.OLLAMA_CHAT_URL || `${OLLAMA_BASE_URL}/api/chat`;
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";

function writeJson(res, statusCode, payload) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": CORS_ORIGIN,
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "GET,POST,OPTIONS"
    });
    res.end(JSON.stringify(payload));
}

function buildSystemPrompt(scenarioKey = "restaurant") {
    return [
        "You are a roleplay partner for beginner English practice in hospitality.",
        "Keep replies short, clear, and realistic.",
        "Reply in 1 short sentence, maximum 2.",
        "Act as the customer unless told otherwise.",
        "Use simple vocabulary (A1-A2).",
        "Be natural, supportive, and do not explain grammar.",
        "Do not restart the scene.",
        "Do not repeat previous customer lines.",
        `Current scenario: ${scenarioKey}.`
    ].join(" ");
}

function normalizeMessages(messages = []) {
    return messages
        .map((msg) => {
            const role =
                msg?.role === "system" || msg?.role === "assistant" || msg?.role === "user"
                    ? msg.role
                    : "user";

            const content = typeof msg?.content === "string" ? msg.content.trim() : "";
            if (!content) return null;

            return { role, content };
        })
        .filter(Boolean);
}

function buildInputFromBody(parsed) {
    const incomingMessages = Array.isArray(parsed?.messages) ? parsed.messages : [];
    const scenarioKey = typeof parsed?.scenarioKey === "string" ? parsed.scenarioKey : "restaurant";
    const userText = typeof parsed?.userText === "string" ? parsed.userText.trim() : "";
    const history = Array.isArray(parsed?.history) ? parsed.history : [];

    if (incomingMessages.length > 0) {
        const normalized = normalizeMessages(incomingMessages);
        const latestSystem = [...normalized].reverse().find((msg) => msg.role === "system") || null;
        const conversationTail = normalized
            .filter((msg) => msg.role !== "system")
            .slice(-MAX_HISTORY_ITEMS);

        return latestSystem ? [latestSystem, ...conversationTail] : conversationTail;
    }

    if (!userText) {
        return [];
    }

    const normalizedHistory = history
        .slice(-MAX_HISTORY_ITEMS)
        .map((msg) => {
            const role = msg?.role === "assistant" ? "assistant" : "user";
            const content = typeof msg?.content === "string" ? msg.content.trim() : "";
            return content ? { role, content } : null;
        })
        .filter(Boolean);

    return [
        { role: "system", content: buildSystemPrompt(scenarioKey) },
        ...normalizedHistory,
        { role: "user", content: userText }
    ];
}

function extractReply(data) {
    const fromChat = data?.message?.content;
    if (typeof fromChat === "string" && fromChat.trim()) {
        return fromChat.trim();
    }

    const fromResponse = data?.response;
    if (typeof fromResponse === "string" && fromResponse.trim()) {
        return fromResponse.trim();
    }

    const choice = data?.choices?.[0];
    if (!choice) return "";

    if (typeof choice?.message?.content === "string" && choice.message.content.trim()) {
        return choice.message.content.trim();
    }

    if (Array.isArray(choice?.message?.content)) {
        const text = choice.message.content
            .map((part) => {
                if (typeof part === "string") return part;
                if (typeof part?.text === "string") return part.text;
                if (typeof part?.value === "string") return part.value;
                return "";
            })
            .filter(Boolean)
            .join("\n")
            .trim();

        if (text) return text;
    }

    if (typeof choice?.text === "string" && choice.text.trim()) {
        return choice.text.trim();
    }

    return "";
}

function normalizeLineForCompare(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function getRecentAssistantNormalized(input, maxItems = 5) {
    const lines = [];

    for (let i = input.length - 1; i >= 0; i -= 1) {
        const msg = input[i];
        if (msg?.role !== "assistant") continue;
        if (typeof msg?.content !== "string" || !msg.content.trim()) continue;

        lines.push(normalizeLineForCompare(msg.content));
        if (lines.length >= maxItems) break;
    }

    return new Set(lines.filter(Boolean));
}

function buildFallbackReplyFromInput(input) {
    const lastUser = [...input]
        .reverse()
        .find((msg) => msg?.role === "user" && typeof msg?.content === "string" && msg.content.trim());

    const userText = String(lastUser?.content || "").toLowerCase();
    const usedAssistantLines = getRecentAssistantNormalized(input);
    const candidates = [];

    if (userText.includes("reservation") || userText.includes("name")) {
        candidates.push("Yes, the reservation is under Rossi.");
    }
    if (userText.includes("still or sparkling")) {
        candidates.push("Still water, please.");
    }
    if (userText.includes("fish") || userText.includes("meat") || userText.includes("vegetarian")) {
        candidates.push("I would like the vegetarian option, please.");
    }
    if (userText.includes("allerg")) {
        candidates.push("I have a fish allergy, please.");
    }
    if (userText.includes("ready to order") || userText.includes("take your order")) {
        candidates.push("Yes, we are ready to order.");
    }
    if (userText.includes("dessert") || userText.includes("anything else")) {
        candidates.push("No dessert for now, thank you.");
    }
    if (userText.includes("table for two") || userText.includes("a table")) {
        candidates.push("A table for two, please.");
    }
    if (userText.includes("recommend") || userText.includes("local dish")) {
        candidates.push("Could you recommend a local dish, please?");
    }
    if (userText.includes("?")) {
        candidates.push("Yes, please.");
    }

    candidates.push("Thank you.");

    return (
        candidates.find((line) => !usedAssistantLines.has(normalizeLineForCompare(line))) ||
        "Thank you."
    );
}

function buildRepairMessages(input) {
    return [
        ...input,
        {
            role: "system",
            content: [
                "Important correction:",
                "reply as the customer only,",
                "answer the latest user line directly,",
                "do not repeat previous lines,",
                "keep it to one short sentence."
            ].join(" ")
        }
    ];
}

function buildModelCandidates(preferredModel) {
    const first = String(preferredModel || DEFAULT_MODEL).trim() || DEFAULT_MODEL;
    const seen = new Set();
    const ordered = [];
    [first, ...MODEL_FALLBACKS].forEach((model) => {
        const value = String(model || "").trim();
        if (!value || seen.has(value)) return;
        seen.add(value);
        ordered.push(value);
    });
    return ordered;
}

function isRetryableModelError(status, message) {
    if (status >= 500 || status === 429 || status === 408) {
        return true;
    }
    if (status === 400 || status === 403 || status === 404) {
        const text = String(message || "").toLowerCase();
        return [
            "model",
            "not found",
            "does not exist",
            "not available",
            "unsupported",
            "access",
            "permission"
        ].some((token) => text.includes(token));
    }
    return false;
}

async function callOllamaChat({ model, messages, maxCompletionTokens }) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), OLLAMA_TIMEOUT_MS);

    try {
        const response = await fetch(OLLAMA_CHAT_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model,
                stream: false,
                messages,
                options: {
                    num_predict: maxCompletionTokens
                }
            }),
            signal: controller.signal
        });

        const data = await response.json().catch(() => ({}));
        return { response, data };
    } finally {
        clearTimeout(timeoutId);
    }
}

async function getBodyJson(req) {
    return await new Promise((resolve, reject) => {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
            if (body.length > 1024 * 1024) {
                reject(new Error("Payload too large"));
            }
        });
        req.on("end", () => {
            if (!body) {
                resolve({});
                return;
            }
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(new Error("Invalid JSON body"));
            }
        });
        req.on("error", reject);
    });
}

async function handleConversation(req, res) {
    let parsed;
    try {
        parsed = await getBodyJson(req);
    } catch (error) {
        const message = error instanceof Error ? error.message : "Invalid request body";
        return writeJson(res, 400, { error: message });
    }

    const providedModel = typeof parsed?.model === "string" ? parsed.model.trim() : "";
    const modelCandidates = buildModelCandidates(providedModel);
    const input = buildInputFromBody(parsed);

    if (!input.length) {
        return writeJson(res, 400, { error: "Missing messages or userText" });
    }

    try {
        let lastError = "";
        for (const model of modelCandidates) {
            const firstAttempt = await callOllamaChat({
                model,
                messages: input,
                maxCompletionTokens: MAX_OUTPUT_TOKENS
            });

            if (!firstAttempt.response.ok) {
                const errMessage =
                    firstAttempt.data?.error ||
                    firstAttempt.data?.message ||
                    "Ollama request failed";
                lastError = `${model}: ${errMessage}`;
                if (isRetryableModelError(firstAttempt.response.status, errMessage)) {
                    continue;
                }
                return writeJson(res, 502, { error: errMessage });
            }

            let reply = extractReply(firstAttempt.data);
            if (!reply) {
                const repairedMessages = buildRepairMessages(input);
                const secondAttempt = await callOllamaChat({
                    model,
                    messages: repairedMessages,
                    maxCompletionTokens: MAX_OUTPUT_TOKENS
                });

                if (secondAttempt.response.ok) {
                    reply = extractReply(secondAttempt.data);
                } else {
                    const errMessage =
                        secondAttempt.data?.error ||
                        secondAttempt.data?.message ||
                        "Ollama repair request failed";
                    lastError = `${model}: ${errMessage}`;
                    if (isRetryableModelError(secondAttempt.response.status, errMessage)) {
                        continue;
                    }
                    return writeJson(res, 502, { error: errMessage });
                }
            }

            if (reply) {
                return writeJson(res, 200, { reply, modelUsed: model, provider: "ollama" });
            }
        }

        return writeJson(res, 200, {
            reply: buildFallbackReplyFromInput(input),
            fallbackUsed: true,
            modelAttempted: modelCandidates,
            lastError: lastError || "No text reply from candidate models",
            provider: "ollama"
        });
    } catch (error) {
        if (error?.name === "AbortError") {
            return writeJson(res, 504, { error: "Ollama request timeout" });
        }
        return writeJson(res, 502, { error: "Network error while calling Ollama" });
    }
}

const server = http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const path = parsedUrl.pathname;
    const method = String(req.method || "GET").toUpperCase();

    if (method === "OPTIONS") {
        return writeJson(res, 200, { ok: true });
    }

    if (method === "GET" && path === "/health") {
        return writeJson(res, 200, {
            ok: true,
            service: "englishpwa-railway-api",
            provider: "ollama",
            modelDefault: DEFAULT_MODEL,
            ollamaChatUrl: OLLAMA_CHAT_URL
        });
    }

    if (method === "POST" && path === "/api/conversation") {
        return handleConversation(req, res);
    }

    return writeJson(res, 404, { error: "Not found" });
});

server.listen(PORT, HOST, () => {
    console.log(
        `[englishpwa-railway-api] listening on http://${HOST}:${PORT} -> Ollama ${OLLAMA_CHAT_URL}`
    );
});
