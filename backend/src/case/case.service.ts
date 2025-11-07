import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CaseQueryDto } from './dto/case-query.dto';

@Injectable()
export class CaseService {
  constructor(private prisma: PrismaService) {}

  /**
   * 查询案例列表（支持筛选和分页）
   */
  async getCases(queryDto: CaseQueryDto) {
    const { category, industry, keyword, isFeatured, page = 1, pageSize = 10 } = queryDto;

    // 构建查询条件
    const where: any = {};

    if (category) {
      where.category = category;
    }

    if (industry) {
      // 如果Case表有industry字段，使用它；否则需要通过其他方式筛选
      // 这里假设industry信息在background或description中
      where.OR = [
        { background: { contains: industry } },
        { description: { contains: industry } },
      ];
    }

    if (keyword) {
      where.OR = [
        { title: { contains: keyword } },
        { subtitle: { contains: keyword } },
        { background: { contains: keyword } },
      ];
    }

    if (isFeatured !== undefined) {
      where.isFeatured = isFeatured;
    }

    // 计算分页
    const skip = (page - 1) * pageSize;
    const take = pageSize;

    // 查询数据
    const [list, total] = await Promise.all([
      this.prisma.case.findMany({
        where,
        skip,
        take,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.case.count({ where }),
    ]);

    // 解析JSON字符串字段
    const cases = list.map((item) => ({
      ...item,
      techStack: this.parseJsonField(item.techStack),
      features: this.parseJsonField(item.features),
    }));

    return {
      list: cases,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  /**
   * 查询案例详情
   */
  async getCaseById(id: string) {
    const caseItem = await this.prisma.case.findUnique({
      where: { id },
    });

    if (!caseItem) {
      throw new Error('Case not found');
    }

    // 解析JSON字符串字段
    return {
      ...caseItem,
      techStack: this.parseJsonField(caseItem.techStack),
      features: this.parseJsonField(caseItem.features),
    };
  }

  /**
   * 获取案例分类列表
   */
  async getCategories() {
    const categories = await this.prisma.case.findMany({
      select: {
        category: true,
      },
      distinct: ['category'],
    });

    return categories.map((item) => item.category);
  }

  /**
   * 解析JSON字段（处理字符串格式的JSON）
   */
  private parseJsonField(value: string): any {
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }
}
