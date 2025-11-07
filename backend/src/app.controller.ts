import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('根路径')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'API根路径' })
  getRoot() {
    return {
      message: 'Meteor X官网API',
      version: '1.0.0',
      docs: '/api/docs',
      endpoints: {
        chat: '/api/chat',
        contact: '/api/contact',
        case: '/api/case',
        quote: '/api/quote',
        admin: '/api/admin',
      },
    };
  }

  @Get('api')
  @ApiOperation({ summary: 'API信息' })
  getApiInfo() {
    return {
      message: 'Meteor X官网API',
      version: '1.0.0',
      docs: '/api/docs',
    };
  }
}

