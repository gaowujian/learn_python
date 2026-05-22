#!/bin/bash

echo "🚀 启动 React 前端..."
cd "$(dirname "$0")/client"

echo "📦 安装依赖..."
pnpm install

echo "✅ 前端服务启动中..."
pnpm dev
