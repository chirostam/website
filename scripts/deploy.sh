#!/usr/bin/env bash
set -euo pipefail
docker buildx build \
  --platform linux/arm64 \
  --build-arg NEXT_PUBLIC_SERVER_URL=https://chirostam.com \
  -t ghcr.io/chirostam/website:latest \
  --push .
