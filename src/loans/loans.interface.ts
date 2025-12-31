export type Category = 'property' | 'retail' | 'medical';

export type RiskBand = 'A+' | 'A' | 'B' | 'C' | 'D' | 'E';

export interface Loan {
  id: number;
  category: Category;
  riskBand: RiskBand;
  amount: number;
}
