import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoansModule } from './loans/loans.module';
import { InvestorsModule } from './investors/investors.module';

@Module({
  imports: [LoansModule, InvestorsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
