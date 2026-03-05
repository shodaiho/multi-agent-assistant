import { Agent } from 'openclaw';

/**
 * 元规划器 - 中央协调Agent
 * 负责任务分解、Agent调度、结果整合
 */

export class MetaPlanner {
  constructor() {
    this.agents = {
      taskPlanner: new Agent('agents/task-planner'),
      research: new Agent('agents/research-agent'),
      execution: new Agent('agents/execution-agent'),
      creative: new Agent('agents/creative-agent'),
      learning: new Agent('agents/learning-agent')
    };
    this.memory = new Map();
  }

  /**
   * 分析用户请求，决定使用哪些Agent
   */
  async analyzeRequest(userInput) {
    const analysis = {
      intent: '',
      complexity: 'simple', // simple, medium, complex
      requiredAgents: [],
      estimatedTime: 0
    };

    // 意图识别
    if (userInput.includes('搜索') || userInput.includes('查找') || userInput.includes('了解')) {
      analysis.requiredAgents.push('research');
    }
    if (userInput.includes('写') || userInput.includes('创作') || userInput.includes('设计')) {
      analysis.requiredAgents.push('creative');
    }
    if (userInput.includes('执行') || userInput.includes('运行') || userInput.includes('操作')) {
      analysis.requiredAgents.push('execution');
    }
    if (userInput.includes('规划') || userInput.includes('计划') || userInput.includes('安排')) {
      analysis.requiredAgents.push('taskPlanner');
    }

    // 默认至少使用research
    if (analysis.requiredAgents.length === 0) {
      analysis.requiredAgents.push('research');
    }

    return analysis;
  }

  /**
   * 执行多Agent协作任务
   */
  async execute(userInput) {
    console.log('🎯 Meta-Planner: 开始分析请求...');
    
    // 1. 分析请求
    const analysis = await this.analyzeRequest(userInput);
    console.log(`📊 分析结果: 需要 ${analysis.requiredAgents.length} 个Agent协作`);

    // 2. 并行执行各Agent任务
    const results = await Promise.all(
      analysis.requiredAgents.map(async (agentName) => {
        console.log(`🚀 启动 ${agentName}...`);
        const agent = this.agents[agentName];
        const result = await agent.execute(userInput);
        return { agent: agentName, result };
      })
    );

    // 3. 整合结果
    console.log('🔄 整合各Agent结果...');
    const finalResponse = this.integrateResults(results, userInput);

    // 4. 记录学习数据
    await this.agents.learning.record({
      input: userInput,
      agentsUsed: analysis.requiredAgents,
      result: finalResponse,
      timestamp: new Date()
    });

    return finalResponse;
  }

  /**
   * 整合各Agent的输出
   */
  integrateResults(results, originalInput) {
    let response = `## 📋 多Agent协作报告\n\n`;
    response += `**原始请求**: ${originalInput}\n\n`;
    response += `**参与Agent**: ${results.map(r => r.agent).join(', ')}\n\n`;
    response += `---\n\n`;

    results.forEach(({ agent, result }) => {
      response += `### 🤖 ${agent}\n${result}\n\n`;
    });

    response += `---\n\n✅ **任务完成**`;
    return response;
  }
}

export default MetaPlanner;
