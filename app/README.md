# React + FastAPI 全栈项目

一个极简的全栈项目示例，包含React前端和FastAPI后端。

## 项目结构

```
app/
├── start-all.py       # 🚀 一键启动前后端（推荐）
├── start-server.sh    # 启动后端
├── start-client.sh    # 启动前端
├── README.md
├── client/           # React 前端
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── server/           # FastAPI 后端
    ├── main.py
    └── requirements.txt
```

## 快速开始

### ⭐ 一键启动（推荐）

最简单的方式，一条命令同时启动前后端！

```bash
cd app
python start-all.py
```

这个脚本会自动：

- 创建虚拟环境
- 安装依赖
- 同时启动前端和后端
- 显示服务地址

### 分别启动

#### 后端启动 (FastAPI)

```bash
cd app
./start-server.sh
```

或者手动启动：

```bash
cd app/server

# 安装依赖
pip install -r requirements.txt

# 启动服务
python main.py
```

后端服务将在 <http://localhost:8000> 启动

#### 前端启动 (React)

```bash
cd app
./start-client.sh
```

或者手动启动：

```bash
cd app/client

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

前端应用将在 <http://localhost:3000> 启动

## API 接口

### 消息接口

- `GET /api/message` - 获取欢迎消息
- `POST /api/message` - 发送消息

### Todo 接口

- `GET /api/todos` - 获取待办事项列表
- `POST /api/todos` - 创建新待办
- `PUT /api/todos/{id}` - 更新待办
- `DELETE /api/todos/{id}` - 删除待办

### 文档

访问 <http://localhost:8000/docs> 查看完整的 Swagger API 文档

## 功能特性

- 获取和发送消息
- 待办事项管理（增删改查）
- 响应式设计
- 前后端分离架构

## 技术栈

**前端**

- React 19
- Vite

**后端**

- FastAPI
- Uvicorn

