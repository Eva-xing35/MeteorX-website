import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { QuoteService } from './quote.service';
import { JwtAuthGuard } from '../admin/jwt-auth.guard';

@ApiTags('报价单')
@Controller('quote')
export class QuoteController {
  constructor(private readonly quoteService: QuoteService) {}

  @Get()
  @ApiOperation({ summary: '获取报价单列表' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async getQuotes(@Body() body?: { status?: string }) {
    return this.quoteService.getQuotes(body?.status);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取报价单详情' })
  async getQuoteById(@Param('id') id: string) {
    return this.quoteService.getQuoteById(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: '更新报价单状态' })
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async updateQuoteStatus(@Param('id') id: string, @Body() body: { status: string }) {
    return this.quoteService.updateQuoteStatus(id, body.status);
  }
}

