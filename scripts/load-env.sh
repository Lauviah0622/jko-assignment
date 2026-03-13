#!/bin/bash


ENV_FILE=./.env

echo "use .env file from $(realpath $ENV_FILE)"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

if [ -f "$ENV_FILE" ]; then
  # 過濾掉空行與 # 開頭的註解，再 export
  export $(grep -v '^[[:space:]]*#' "$ENV_FILE" | xargs)
fi
