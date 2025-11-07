import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { QuoteService } from '../quote/quote.service';

@Injectable()
export class ChatService {
  private readonly qianwenApiKey: string;
  private readonly qianwenApiUrl = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';

  constructor(
    private configService: ConfigService,
    private quoteService: QuoteService,
  ) {
    this.qianwenApiKey = this.configService.get<string>('QIANWEN_API_KEY') || '';
  }

  /**
   * AI对话处理
   */
  async chat(message: string, history: any[] = []): Promise<{ message: string; quote?: any }> {
    try {
      // 构建Prompt
      const systemPrompt = this.buildSystemPrompt();
      const userMessage = this.buildUserMessage(message);

      // 调用通义千问API
      const response = await axios.post(
        this.qianwenApiUrl,
        {
          model: 'qwen-turbo',
          input: {
            messages: [
              { role: 'system', content: systemPrompt },
              ...history.slice(-10).map((msg) => ({
                role: msg.role === 'user' ? 'user' : 'assistant',
                content: msg.content,
              })),
              { role: 'user', content: userMessage },
            ],
          },
          parameters: {
            temperature: 0.7,
            max_tokens: 2000,
          },
        },
        {
          headers: {
            'Authorization': `Bearer ${this.qianwenApiKey}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const aiResponse = response.data.output.text || '抱歉，我暂时无法理解您的问题。';

      // 尝试提取需求并生成报价单
      const quote = await this.tryGenerateQuote(message, aiResponse);

      return {
        message: aiResponse,
        quote: quote || undefined,
      };
    } catch (error) {
      console.error('Chat service error:', error);
      return {
        message: '抱歉，服务暂时不可用，请稍后重试或直接联系我们的客户经理。',
      };
    }
  }

  /**
   * 构建系统Prompt
   */
  private buildSystemPrompt(): string {
    return `你是Meteor X的AI报价助手，像流星一样快速为客户匹配方案。

公司业务范围：
1. 小程序开发：微信、支付宝、抖音等多平台小程序，支持支付、物流、会员系统等
2. APP开发：iOS、Android原生及跨平台APP开发
3. 官网开发：企业官网、营销型网站、电商平台
4. 企业系统：ERP、CRM、OA等企业管理系统

报价梯度（参考）：
- 基础版：简单功能，2-4周，3-8万
- 标准版：中等复杂度，1-2个月，8-20万
- 定制版：复杂功能，2-3个月，20万+

品牌话术：
- 强调"快速响应"、"高效交付"
- 使用"像流星一样快速"等品牌联想
- 专业、友好、热情

当用户描述项目需求时，尝试提取以下信息：
- 项目类型（小程序/APP/官网/系统）
- 功能复杂度
- 特殊需求

如果能够明确识别需求，可以提示用户："我已经了解了您的需求，正在为您生成报价单..."`;
  }

  /**
   * 构建用户消息
   */
  private buildUserMessage(message: string): string {
    return message;
  }

  /**
   * 尝试从对话中提取需求并生成报价单
   */
  private async tryGenerateQuote(message: string, aiResponse: string): Promise<any | null> {
    try {
      // 简单的关键词匹配（实际应该使用更复杂的NLP处理）
      const projectType = this.extractProjectType(message);
      const complexity = this.extractComplexity(message);
      const features = this.extractFeatures(message);

      if (projectType && complexity) {
        // 生成报价单
        const quote = await this.quoteService.generateQuote({
          projectName: this.extractProjectName(message) || '未命名项目',
          projectType,
          complexity,
          features,
        });

        return quote;
      }
    } catch (error) {
      console.error('Quote generation error:', error);
    }

    return null;
  }

  /**
   * 提取项目类型
   */
  private extractProjectType(text: string): string | null {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('小程序') || lowerText.includes('miniprogram')) {
      return 'miniprogram';
    }
    if (lowerText.includes('app') || lowerText.includes('应用')) {
      return 'app';
    }
    if (lowerText.includes('官网') || lowerText.includes('网站') || lowerText.includes('website')) {
      return 'website';
    }
    if (lowerText.includes('系统') || lowerText.includes('erp') || lowerText.includes('crm') || lowerText.includes('oa')) {
      return 'system';
    }
    return null;
  }

  /**
   * 提取复杂度
   */
  private extractComplexity(text: string): 'basic' | 'standard' | 'custom' | null {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('简单') || lowerText.includes('基础') || lowerText.includes('basic')) {
      return 'basic';
    }
    if (lowerText.includes('复杂') || lowerText.includes('定制') || lowerText.includes('custom')) {
      return 'custom';
    }
    // 默认标准版
    return 'standard';
  }

  /**
   * 提取功能点
   */
  private extractFeatures(text: string): string[] {
    const features: string[] = [];
    const featureKeywords = [
      '支付', '物流', '会员', '商品', '订单', '搜索', '评论', '分享',
      '登录', '注册', '消息', '通知', '数据', '报表', '权限', '审批',
    ];

    featureKeywords.forEach((keyword) => {
      if (text.includes(keyword)) {
        features.push(keyword);
      }
    });

    return features;
  }

  /**
   * 提取项目名称
   */
  private extractProjectName(text: string): string | null {
    // 简单提取，实际应该使用更复杂的NLP
    const match = text.match(/(?:开发|做|做一个|做一个)(.{1,20})(?:小程序|app|网站|系统)/);
    return match ? match[1].trim() : null;
  }
}

