import React from 'react'; // Optional in modern React, but good practice
import Dashboard from '../pages/Dashboard';
import { adminRoutes } from './AdminRoutes';
import { financeRoutes } from './FinanceRoutes';

export const allDomainRoutes = [
  // The '<' character here requires the .jsx extension
  { id: 'page_dashboard', path: '/', element: <Dashboard />, index: true },
  ...adminRoutes,
  ...financeRoutes,
];