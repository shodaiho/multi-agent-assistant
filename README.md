# OpenClaw Multi-Agent Super Assistant

## 系统概述

这是一个基于 OpenClaw 的多 Agent 协作系统，通过 6 个专业 Agent 协同工作，实现比单 Agent 更强大的任务处理能力。

## Agent 组织架构

```
Meta-Planner (中央协调员)
    ├── Task-Planner (任务规划师)
    ├── Research-Agent (信息研究员)
    ├── Execution-Agent (执行专家)
    ├── Creative-Agent (创意艺术家)
    └── Learning-Agent (学习进化者)
```

## 协作流程

1. **用户请求** → Meta-Planner 接收
2. **意图分析** → 确定任务类型和复杂度
3. **任务分解** → Task-Planner 拆解子任务
4. **Agent 调度** → Meta-Planner 分配给专业 Agent
5. **并行执行** → 多个 Agent 同时工作
6. **结果整合** → Meta-Planner 汇总输出
7. **学习沉淀** → Learning-Agent 记录经验

## 快速开始

```bash
# 启动系统
openclaw start

# 测试多 Agent 协作
# 示例：帮我研究一下 AI 行业最新趋势，并写一份简报
```

## 配置说明

- `agents/` - 各 Agent 配置目录
- `skills/` - 共享技能目录
- `memory/` - 记忆存储配置
- `config/` - 系统配置文件
