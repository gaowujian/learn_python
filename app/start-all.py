#!/usr/bin/env python3
import os
import sys
import subprocess
import signal
import time
from pathlib import Path


def kill_process_on_port(port):
    """杀掉占用指定端口的进程"""
    try:
        if sys.platform == "win32":
            # Windows
            netstat = subprocess.run(
                ["netstat", "-ano"], capture_output=True, text=True
            )
            for line in netstat.stdout.split("\n"):
                if f":{port}" in line and "LISTENING" in line:
                    parts = line.split()
                    pid = parts[-1]
                    if pid:
                        subprocess.run(["taskkill", "/F", "/PID", pid], capture_output=True)
                        print(f"  💀 已终止占用端口 {port} 的进程 (PID: {pid})")
        else:
            # macOS/Linux
            result = subprocess.run(
                ["lsof", "-ti", f":{port}"], capture_output=True, text=True
            )
            pids = result.stdout.strip().split("\n")
            for pid in pids:
                if pid.strip():
                    subprocess.run(["kill", "-9", pid.strip()], capture_output=True)
                    print(f"  💀 已终止占用端口 {port} 的进程 (PID: {pid})")
    except Exception:
        pass


def is_port_in_use(port):
    """检查端口是否被占用"""
    import socket
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        result = sock.connect_ex(('127.0.0.1', port))
        sock.close()
        return result == 0
    except Exception:
        return False


def main():
    app_dir = Path(__file__).parent
    server_dir = app_dir / "server"
    client_dir = app_dir / "client"
    
    print("=" * 60)
    print("  React + FastAPI 全栈项目启动器")
    print("=" * 60)
    print()

    processes = []

    def cleanup(signum, frame):
        print("\n\n👋 正在停止服务...")
        for p in processes:
            if p.poll() is None:
                try:
                    p.terminate()
                except:
                    pass
        for p in processes:
            try:
                p.wait(timeout=5)
            except:
                try:
                    p.kill()
                except:
                    pass
        print("✅ 服务已停止")
        sys.exit(0)

    signal.signal(signal.SIGINT, cleanup)
    signal.signal(signal.SIGTERM, cleanup)

    try:
        # 检查并清理端口
        print("🔍 检查端口占用情况...")
        for port in [8000, 3000]:
            if is_port_in_use(port):
                print(f"⚠️  端口 {port} 被占用，正在清理...")
                kill_process_on_port(port)
                time.sleep(1)
        
        # 再次检查
        all_clear = True
        for port in [8000, 3000]:
            if is_port_in_use(port):
                print(f"❌ 端口 {port} 仍然被占用！")
                all_clear = False
        if not all_clear:
            print("请手动关闭占用端口的程序后重试")
            return
        print("✅ 端口已就绪")
        print()

        # 检查并创建虚拟环境
        print("📦 检查并安装后端依赖...")
        venv_dir = server_dir / "venv"
        if not venv_dir.exists():
            print(f"  创建虚拟环境...")
            subprocess.run(
                [sys.executable, "-m", "venv", "venv"],
                cwd=server_dir,
                check=True
            )

        # 获取正确的 venv 路径
        if sys.platform == "win32":
            pip_path = venv_dir / "Scripts" / "pip.exe"
            python_path = venv_dir / "Scripts" / "python.exe"
        else:
            pip_path = venv_dir / "bin" / "pip"
            python_path = venv_dir / "bin" / "python"

        # 安装后端依赖
        print(f"  安装依赖...")
        subprocess.run(
            [str(pip_path), "install", "-r", "requirements.txt"],
            cwd=server_dir,
            check=True
        )
        print("✅ 后端依赖已就绪")
        print()

        # 检查并安装前端依赖
        print("📦 检查并安装前端依赖...")
        if not (client_dir / "node_modules").exists():
            subprocess.run(
                ["pnpm", "install"],
                cwd=client_dir,
                check=True
            )
        print("✅ 前端依赖已就绪")
        print()

        # 启动后端
        print("🚀 启动 FastAPI 后端...")
        server_process = subprocess.Popen(
            [str(python_path), "main.py"],
            cwd=server_dir,
        )
        processes.append(server_process)
        time.sleep(3)

        if server_process.poll() is not None:
            print("❌ 后端启动失败！")
            cleanup(None, None)
            return

        # 启动前端
        print("🚀 启动 React 前端...")
        client_process = subprocess.Popen(
            ["pnpm", "dev"],
            cwd=client_dir,
        )
        processes.append(client_process)

        print()
        print("=" * 60)
        print("  ✅ 服务已全部启动！")
        print(f"  📡 后端: http://localhost:8000")
        print(f"  📡 前端: http://localhost:3000")
        print(f"  📄 API 文档: http://localhost:8000/docs")
        print("  按 Ctrl+C 停止所有服务")
        print("=" * 60)
        print()

        # 等待任一进程结束
        while True:
            for p in processes:
                if p.poll() is not None:
                    print(f"⚠️  进程已退出，正在关闭所有服务...")
                    cleanup(None, None)
                    return
            time.sleep(1)

    except Exception as e:
        print(f"❌ 错误: {e}")
        cleanup(None, None)
    finally:
        # 确保清理工作被执行
        pass


if __name__ == "__main__":
    main()
