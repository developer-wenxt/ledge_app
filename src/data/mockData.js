export const entries = [
  { id: 1, account: '41000', subAccount: 'S-100', division: 'HQ', dept: 'Finance', type: 'Ad-hoc', customerRef: 'CR-2025-1000', amount: 12500, created: '5/15/2026', createdBy: 'Admin', status: 'Progressing' },
  { id: 2, account: '41001', subAccount: 'S-101', division: 'North', dept: 'Sales', type: 'Instalment', customerRef: 'CR-2025-1001', amount: 8200, created: '5/13/2026', createdBy: 'smith', status: 'Progressing' },
  { id: 3, account: '41002', subAccount: 'S-102', division: 'South', dept: 'Operations', type: 'Renewal', customerRef: 'CR-2025-1002', amount: 15600, created: '5/11/2026', createdBy: 'smith', status: 'Collected' },
  { id: 4, account: '41003', subAccount: 'S-103', division: 'HQ', dept: 'Finance', type: 'Ad-hoc', customerRef: 'CR-2025-1003', amount: 4300, created: '5/9/2026', createdBy: 'khan', status: 'Progressing' },
  { id: 5, account: '41004', subAccount: 'S-104', division: 'HQ', dept: 'Finance', type: 'Instalment', customerRef: 'CR-2025-1004', amount: 9800, created: '5/7/2026', createdBy: 'khan', status: 'Collected' },
  { id: 6, account: '41005', subAccount: 'S-105', division: 'North', dept: 'Sales', type: 'Renewal', customerRef: 'CR-2025-1005', amount: 22000, created: '5/5/2026', createdBy: 'smith', status: 'Collected' },
  { id: 7, account: '41006', subAccount: 'S-106', division: 'HQ', dept: 'Operations', type: 'Ad-hoc', customerRef: 'CR-2025-1006', amount: 6750, created: '5/3/2026', createdBy: 'khan', status: 'Progressing' },
  { id: 8, account: '41007', subAccount: 'S-107', division: 'East', dept: 'IT', type: 'Instalment', customerRef: 'CR-2025-1007', amount: 11250, created: '5/1/2026', createdBy: 'smith', status: 'Collected' },
  { id: 9, account: '41008', subAccount: 'S-108', division: 'HQ', dept: 'Finance', type: 'Renewal', customerRef: 'CR-2025-1008', amount: 18900, created: '4/29/2026', createdBy: 'khan', status: 'Progressing' },
];

export const divisions = ['HQ', 'North', 'South', 'East', 'West'];
export const departments = {
  HQ: ['Finance', 'Operations', 'HR'],
  North: ['Sales', 'Operations'],
  South: ['Operations', 'Logistics'],
  East: ['IT', 'Engineering'],
  West: ['Sales', 'Marketing'],
};
export const entryTypes = ['Ad-hoc', 'Instalment', 'Renewal'];

export const monthlyData = [
  { month: '2026-04', 'Ad-hoc': 10550, 'Instalment': 20050, 'Renewal': 18900 },
  { month: '2026-05', 'Ad-hoc': 23550, 'Instalment': 29250, 'Renewal': 56500 },
];
