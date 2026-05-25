#!/bin/zsh

set -euo pipefail

PROJECT_DIR="/Users/llllllllllllll/python/工具箱/ClaudeCodeDeepSeek"
RUNNER="$PROJECT_DIR/run.sh"

if [[ ! -x "$RUNNER" ]]; then
  echo "未找到可执行启动脚本：$RUNNER"
  echo "请检查 ClaudeCodeDeepSeek 工具目录是否仍在原位置。"
  read -k 1 "?按任意键退出..."
  exit 1
fi

cd "$PROJECT_DIR"
exec "$RUNNER" "$@"
