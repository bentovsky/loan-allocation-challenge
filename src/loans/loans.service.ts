import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { Category, Loan, RiskBand } from './loans.interface';
import { Investor } from '../investors/investors.interface';

@Injectable()
export class LoansService {
  private loans = new Map<number, Loan>();

  constructor() {
    this.initLoans();
  }

  getLoans(): Map<number, Loan> {
    return this.loans;
  }

  private initLoans(): void {
    this.buildLoan(1, 500, 'medical', 'A');
    this.buildLoan(2, 5000, 'property', 'A');
    this.buildLoan(3, 50000, 'retail', 'A');
    this.buildLoan(4, 500, 'medical', 'A');
    this.buildLoan(5, 5000, 'property', 'A');
    this.buildLoan(6, 50000, 'retail', 'A');
    this.buildLoan(7, 500, 'medical', 'A');
    this.buildLoan(8, 5000, 'property', 'A');
    this.buildLoan(9, 50000, 'retail', 'A');
    this.buildLoan(10, 500, 'medical', 'A');
    this.buildLoan(11, 5000, 'property', 'A');
    this.buildLoan(12, 50000, 'retail', 'A');
    this.buildLoan(13, 500, 'medical', 'A');
    this.buildLoan(14, 5000, 'property', 'A');
    this.buildLoan(15, 50000, 'retail', 'A');
  }

  getAvailableLoans(investor: Investor): Loan[] {
    const availableLoans: Loan[] = [];
    const tempPropertyLoans: Loan[] = [];
    const loans = Array.from(this.loans.values());
    const loansArray = [...loans.values()];
    const propertyLoansCount = loansArray.reduce(
      (acc, curr) => (curr.category === 'property' ? acc + 1 : acc),
      0,
    );
    switch (investor.name) {
      case 'Bob':
        for (const [key, value] of this.loans.entries()) {
          if (value.category === 'property') {
            availableLoans.push(value);
          }
        }
        break;
      case 'Anna':
        for (const [key, value] of this.loans.entries()) {
          if (value.category === 'property' || value.category === 'retail') {
            availableLoans.push(value);
          }
        }
        break;

      case 'Jeff':
        for (const [key, value] of this.loans.entries()) {
          if (value.riskBand === 'A') {
            availableLoans.push(value);
          }
        }
        break;

      case 'Dave':
        for (const [key, value] of this.loans.entries()) {
          if (
            value.category === 'property' &&
            tempPropertyLoans.length < propertyLoansCount * 0.3
          ) {
            tempPropertyLoans.push(value);
          } else {
            availableLoans.push(value);
          }
          availableLoans.push(...tempPropertyLoans);
        }
        break;

      case 'Albert':
        for (const [key, value] of this.loans.entries()) {
          if (
            value.riskBand in ['A+', 'A', 'B'] &&
            value.category === 'property'
          ) {
            availableLoans.push(value);
          }
        }
        break;

      default:
        throw new InternalServerErrorException('Investor not implemented');
    }

    return this.filterByAmountOfMoney(availableLoans, investor.moneyToInvest);
  }

  private filterByAmountOfMoney(loans: Loan[], moneyToInvest: number): Loan[] {
    const sortedLoans = loans.sort((a, b) => b.amount - a.amount);
    const availableLoans: Loan[] = [];
    let availableAmount = moneyToInvest;
    for (let i = 0; i < sortedLoans.length; i++) {
      if (sortedLoans[i].amount <= availableAmount) {
        availableLoans.push(sortedLoans[i]);
        availableAmount -= sortedLoans[i].amount;
      } else {
        break;
      }
    }
    return availableLoans;
  }

  private buildLoan(
    id: number,
    amount: number,
    category: Category,
    riskBand: RiskBand,
  ) {
    this.loans.set(id, {
      id,
      amount,
      category,
      riskBand,
    });
  }
}
