// Provisional UI model. All balances and totals are supplied independently.
export type DashboardData = {
  user: { firstName: string };
  realized: number;
  projected: number;
  month: { date: Date; income: number; expenses: number };
  commitments: { id: string; description: string; expectedDate: Date; amount: number }[];
};

const today = new Date();

function upcomingDate(days: number) {
  return new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);
}

export const dashboardMock: DashboardData = {
  user: { firstName: 'Marina' },
  realized: 12840.75,
  projected: 10965.35,
  month: { date: today, income: 8650, expenses: 3420.5 },
  commitments: [
    { id: '1', description: 'Internet', expectedDate: upcomingDate(1), amount: 119.9 },
    { id: '2', description: 'Energia elétrica', expectedDate: upcomingDate(3), amount: 255.5 },
    { id: '3', description: 'Aluguel', expectedDate: upcomingDate(5), amount: 1500 },
  ],
};
