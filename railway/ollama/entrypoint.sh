#!/bin/sh
set -eu

ollama serve &
OLLAMA_PID=$!

shutdown() {
  kill "$OLLAMA_PID" 2>/dev/null || true
}
trap shutdown INT TERM

READY=0
for _ in $(seq 1 60); do
  if ollama list >/dev/null 2>&1; then
    READY=1
    break
  fi
  sleep 1
done

if [ "$READY" -ne 1 ]; then
  echo "Ollama daemon did not become ready in time" >&2
  wait "$OLLAMA_PID"
  exit 1
fi

MODELS="${OLLAMA_PRELOAD_MODELS:-llama3.2:latest,deepseek-r1:latest}"
OLD_IFS="$IFS"
IFS=','
for model in $MODELS; do
  IFS="$OLD_IFS"
  model_trimmed=$(echo "$model" | sed 's/^ *//;s/ *$//')
  IFS=','
  if [ -n "$model_trimmed" ]; then
    echo "Ensuring model: $model_trimmed"
    ollama pull "$model_trimmed"
  fi
done
IFS="$OLD_IFS"

wait "$OLLAMA_PID"
