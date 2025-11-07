import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface GenerateQuoteDto {
  projectName: string;
  projectType: string;
  complexity: 'basic' | 'standard' | 'custom';
  features: string[];
}

@Injectable()
export class QuoteService {
  // 报价模板配置
  private readonly quoteTemplates = {
    miniprogram: {
      basic: {
        baseHours: 80,
        baseCost: 30000,
        deliveryDays: 14,
        features: ['商品展示', '下单功能', '基础支付'],
      },
      standard: {
        baseHours: 160,
        baseCost: 80000,
        deliveryDays: 30,
        features: ['商品展示', '下单功能', '支付集成', '物流跟踪', '会员系统'],
      },
      custom: {
        baseHours: 320,
        baseCost: 200000,
        deliveryDays: 60,
        features: ['完整电商功能', '营销工具', '数据分析', '多端适配'],
      },
    },
    app: {
      basic: {
        baseHours: 120,
        baseCost: 50000,
        deliveryDays: 21,
        features: ['基础功能', '用户系统', '数据同步'],
      },
      standard: {
        baseHours: 240,
        baseCost: 120000,
        deliveryDays: 45,
        features: ['完整功能', '支付集成', '推送通知', '第三方登录'],
      },
      custom: {
        baseHours: 480,
        baseCost: 300000,
        deliveryDays: 90,
        features: ['定制化功能', '复杂业务逻辑', '性能优化', '安全加固'],
      },
    },
    website: {
      basic: {
        baseHours: 60,
        baseCost: 25000,
        deliveryDays: 14,
        features: ['响应式设计', '内容管理', 'SEO基础'],
      },
      standard: {
        baseHours: 120,
        baseCost: 60000,
        deliveryDays: 30,
        features: ['响应式设计', '内容管理', 'SEO优化', '数据分析', '后台管理'],
      },
      custom: {
        baseHours: 240,
        baseCost: 150000,
        deliveryDays: 60,
        features: ['定制化设计', '高级功能', '系统集成', '性能优化'],
      },
    },
    system: {
      basic: {
        baseHours: 200,
        baseCost: 100000,
        deliveryDays: 45,
        features: ['基础功能', '用户管理', '权限控制'],
      },
      standard: {
        baseHours: 400,
        baseCost: 200000,
        deliveryDays: 90,
        features: ['完整功能', '流程管理', '数据报表', '系统集成'],
      },
      custom: {
        baseHours: 800,
        baseCost: 500000,
        deliveryDays: 180,
        features: ['定制化开发', '复杂业务逻辑', '大数据处理', '高并发支持'],
      },
    },
  };

  constructor(private prisma: PrismaService) {}

  /**
   * 生成报价单
   */
  async generateQuote(dto: GenerateQuoteDto) {
    const template = this.quoteTemplates[dto.projectType]?.[dto.complexity];
    if (!template) {
      throw new Error('Invalid project type or complexity');
    }

    // 合并功能列表（转换为JSON字符串）
    const allFeatures = [...template.features, ...dto.features].filter(
      (v, i, a) => a.indexOf(v) === i,
    );
    const features = JSON.stringify(allFeatures);

    // 根据额外功能调整工时和费用
    const extraFeatures = dto.features.filter((f) => !template.features.includes(f));
    const extraHours = extraFeatures.length * 10;
    const estimatedHours = template.baseHours + extraHours;
    const estimatedCost = Number(template.baseCost) + extraHours * 500;

    // 保存到数据库
    const quote = await this.prisma.quote.create({
      data: {
        projectName: dto.projectName,
        projectType: dto.projectType,
        version: dto.complexity,
        features,
        estimatedHours,
        estimatedCost,
        deliveryDays: template.deliveryDays,
        status: 'pending',
      },
    });

    return {
      id: quote.id,
      projectName: quote.projectName,
      projectType: quote.projectType,
      version: quote.version,
      features: JSON.parse(quote.features || '[]'),
      estimatedHours: quote.estimatedHours,
      estimatedCost: Number(quote.estimatedCost),
      deliveryDays: quote.deliveryDays,
      createdAt: quote.createdAt,
    };
  }

  /**
   * 获取报价单列表
   */
  async getQuotes(status?: string) {
    return this.prisma.quote.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * 获取报价单详情
   */
  async getQuoteById(id: string) {
    return this.prisma.quote.findUnique({
      where: { id },
    });
  }

  /**
   * 更新报价单状态
   */
  async updateQuoteStatus(id: string, status: string) {
    return this.prisma.quote.update({
      where: { id },
      data: { status },
    });
  }
}

