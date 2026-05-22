#!/bin/bash

echo "🚀 启动 FastAPI 后端..."
cd "$(dirname "$0")/server"

if [ ! -d "venv" ]; then
    echo "📦 创建虚拟环境..."
    python3 -m venv venv
fi

source venv/bin/activate

echo "📦 安装依赖..."
pip install -q -r requirements.txt

echo "✅ 后端服务启动中..."
python main.py
