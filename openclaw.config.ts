import { defineConfig } from 'openclaw';
import MetaPlanner from './agents/meta-planner/index.js';

export default defineConfig({
  // 系统名称
  name: 'Multi-Agent Super Assistant',
  
  // 主入口 - 元规划器
  main: MetaPlanner,
  
  // 共享技能
  skills: [
    './skills/web-search',
    './skills/file-operations',
    './skills/code-execution',
    './skills/content-generation',
    './skills/data-analysis'
  ],
  
  // Agent配置
  agents: {
    'meta-planner': {
      enabled: true,
      priority: 1
    },
    'task-planner': {
      enabled: true,
      priority: 2
    },
    'research-agent': {
      enabled: true,
      priority: 2
    },
    'execution-agent': {
      enabled: true,
      priority: 2
    },
    'creative-agent': {
      enabled: true,
      priority: 2
    },
    'learning-agent': {
      enabled: true,
      priority: 3
    }
  },
  
  // 记忆系统配置
  memory: {
    type: 'vector',
    provider: 'local',
    ttl: 7 * 24 * 60 * 60 * 1000 // 7天
  },
  
  // 消息总线配置
  messageBus: {
    type: 'in-memory', // 或 'redis'
    retry: {
      maxAttempts: 3,
      backoff: 1000
    }
  },
  
  // 日志配置
  logging: {
    level: 'info',
    output: './logs/assistant.log'
  },
  
  // 安全配置
  security: {
    sandbox: true,
    allowedCommands: ['read', 'write', 'exec'],
    blockedPaths: ['~/.ssh', '~/.env']
  }
});
