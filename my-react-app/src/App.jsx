import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DomainProviders } from './context/DomainRegistry';
import { allDomainRoutes } from './routes'; // Import the merged array
import MainLayout from './layouts/MainLayout';
import NotFound from './pages/NotFound'; // Import your new page

function AppRoutes() {
  const { permissions } = useAuth(); // Access your Permission JSON

  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {allDomainRoutes.map((route) => {
          // SECURITY CHECK: If no view permission, skip rendering this route
          const hasViewPermission = permissions[route.id]?.view;

          // Always allow Dashboard (index), but check others
          if (!route.index && !hasViewPermission) return null;

          return (
            <Route 
              key={route.id} 
              index={route.index} 
              path={route.path} 
              element={route.element} 
            />
          );
        })}

        {/* --- THE CATCH-ALL ROUTE --- */}
        {/* This must be the LAST child of Routes */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <DomainProviders>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </DomainProviders>
    </AuthProvider>
  );
}