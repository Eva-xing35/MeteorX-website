import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { ChatService } from './chat.service';

@ApiTags('AI客服')
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'AI对话' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', description: '用户消息' },
        history: { type: 'array', description: '历史对话' },
      },
    },
  })
  async chat(@Body() body: { message: string; history?: any[] }) {
    return this.chatService.chat(body.message, body.history || []);
  }
}

