import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { InvestorsService } from './investors.service';
import { Loan } from 'src/loans/loans.interface';

@Controller('investors')
export class InvestorsController {
  constructor(private investorsService: InvestorsService) {}

  @Get(':id')
  getLoansToInvest(@Param('id', ParseIntPipe) id: number): {
    id: number;
    availableLoans: Loan[];
  } {
    return this.investorsService.loansToInvest(id);
  }
}
