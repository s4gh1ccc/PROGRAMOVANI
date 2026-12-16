#!/bin/zsh
cd "$(dirname "$0")"
export PATH="$PWD/.runtime/node/bin:$PATH"
npm run dev -- --host 127.0.0.1 --open
