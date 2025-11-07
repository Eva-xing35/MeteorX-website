import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { ChatModule } from './chat/chat.module';
import { ConsultationModule } from './consultation/consultation.module';
import { QuoteModule } from './quote/quote.module';
import { CaseModule } from './case/case.module';
import { AdminModule } from './admin/admin.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    ChatModule,
    ConsultationModule,
    QuoteModule,
    CaseModule,
    AdminModule,
  ],
  controllers: [AppController],
})
export class AppModule {}

