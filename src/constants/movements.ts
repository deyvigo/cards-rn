export interface QuickMovementModel {
  amount: number
  type: 'expense' | 'income'
}

export const quickMovements: QuickMovementModel[] = [
  { amount: 0.75, type: 'expense' },
  { amount: 1.21, type: 'expense' },
  { amount: 5, type: 'income' },
]

export const FARE_AMOUNT = quickMovements[0].amount
