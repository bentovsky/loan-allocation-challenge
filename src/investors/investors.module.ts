import { Module } from '@nestjs/common';
import { InvestorsService } from './investors.service';
import { InvestorsController } from './investors.controller';
import { LoansService } from 'src/loans/loans.service';

@Module({
  providers: [InvestorsService, LoansService],
  controllers: [InvestorsController],
})
export class InvestorsModule {}
