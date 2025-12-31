import { Injectable, NotFoundException } from '@nestjs/common';
import { LoansService } from 'src/loans/loans.service';
import { Investor } from './investors.interface';
import { Loan } from '../loans/loans.interface';

@Injectable()
export class InvestorsService {
  private investors = new Map<number, Investor>();
  constructor(private loansService: LoansService) {
    this.initInvestors();
  }

  loansToInvest(id: number): {
    id: number;
    availableLoans: Loan[];
  } {
    const investor = this.investors.get(id);
    if (!investor) {
      throw new NotFoundException('Investor not found');
    }
    const availableLoans = this.loansService.getAvailableLoans(investor);
    return { id, availableLoans };
  }

  private initInvestors(): void {
    this.investors.set(1, {
      id: 1,
      name: 'Bob',
      moneyToInvest: 10000,
    });
    this.investors.set(2, {
      id: 2,
      name: 'Anna',
      moneyToInvest: 100,
    });
    this.investors.set(3, {
      id: 3,
      name: 'Jeff',
      moneyToInvest: 10000,
    });
    this.investors.set(4, {
      id: 4,
      name: 'Dave',
      moneyToInvest: 10000000,
    });
    this.investors.set(5, {
      id: 5,
      name: 'Albert',
      moneyToInvest: 100000000,
    });
  }
}
