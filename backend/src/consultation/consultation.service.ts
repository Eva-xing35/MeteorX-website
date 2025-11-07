import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ConsultationService {
  private transporter: nodemailer.Transporter;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    // 配置邮件服务（示例，实际需要配置SMTP）
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('SMTP_HOST'),
      port: this.configService.get('SMTP_PORT'),
      secure: false,
      auth: {
        user: this.configService.get('SMTP_USER'),
        pass: this.configService.get('SMTP_PASS'),
      },
    });
  }

  /**
   * 创建咨询记录
   */
  async create(data: {
    name: string;
    company?: string;
    phone: string;
    email: string;
    projectType: string;
    description: string;
  }) {
    const consultation = await this.prisma.consultation.create({
      data: {
        ...data,
        status: 'pending',
      },
    });

    // 发送通知邮件
    await this.sendNotification(consultation);

    return consultation;
  }

  /**
   * 获取咨询列表
   */
  async getConsultations(status?: string) {
    return this.prisma.consultation.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * 更新咨询状态
   */
  async updateStatus(id: string, status: string) {
    return this.prisma.consultation.update({
      where: { id },
      data: { status },
    });
  }

  /**
   * 发送通知邮件
   */
  private async sendNotification(consultation: any) {
    try {
      await this.transporter.sendMail({
        from: this.configService.get('SMTP_FROM'),
        to: this.configService.get('ADMIN_EMAIL'),
        subject: `新咨询：${consultation.name} - ${consultation.projectType}`,
        html: `
          <h2>新的咨询记录</h2>
          <p><strong>姓名：</strong>${consultation.name}</p>
          <p><strong>公司：</strong>${consultation.company || '未填写'}</p>
          <p><strong>电话：</strong>${consultation.phone}</p>
          <p><strong>邮箱：</strong>${consultation.email}</p>
          <p><strong>项目类型：</strong>${consultation.projectType}</p>
          <p><strong>描述：</strong>${consultation.description}</p>
        `,
      });
    } catch (error) {
      console.error('发送邮件失败:', error);
    }
  }
}

