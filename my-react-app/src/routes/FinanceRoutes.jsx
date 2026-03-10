import TransactionPage from '../pages/Transaction';
import CategoryPage from '../pages/Category';
import TypePage from '../pages/Type';

export const financeRoutes = [
  { id: 'page_transactions', path: 'transactions', element: <TransactionPage /> },
  { id: 'page_categories', path: 'categories', element: <CategoryPage /> },
  { id: 'page_types', path: 'types', element: <TypePage /> },
];