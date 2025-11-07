import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { IsString, IsEmail, IsNotEmpty, IsOptional } from 'class-validator';
import { ConsultationService } from './consultation.service';
import { JwtAuthGuard } from '../admin/jwt-auth.guard';

class CreateConsultationDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  company?: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  projectType: string;

  @IsString()
  @IsNotEmpty()
  description: string;
}

@ApiTags('咨询')
@Controller('contact')
export class ConsultationController {
  constructor(private readonly consultationService: ConsultationService) {}

  @Post()
  @ApiOperation({ summary: '提交咨询' })
  @ApiBody({ type: CreateConsultationDto })
  async create(@Body() dto: CreateConsultationDto) {
    return this.consultationService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: '获取咨询列表' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async getConsultations(@Body() body?: { status?: string }) {
    return this.consultationService.getConsultations(body?.status);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: '更新咨询状态' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async updateStatus(@Param('id') id: string, @Body() body: { status: string }) {
    return this.consultationService.updateStatus(id, body.status);
  }
}

