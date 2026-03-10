import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MainLayout() {
  const { permissions } = useAuth();

  // Define the menu structure with groups
  const menuConfig = [
    { id: 'page_dashboard', label: 'Dashboard', path: '/', isGroup: false },
    { id: 'page_transactions', label: 'Transactions', path: '/transactions', isGroup: false },
    { id: 'page_cities', label: 'Cities', path: '/cities', isGroup: false },
    { 
      label: 'Setting', 
      isGroup: true, 
      children: [
        { id: 'page_categories', label: 'Categories', path: '/categories' },
        { id: 'page_types', label: 'Type', path: '/types' }
      ] 
    }
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#fff' }}>
      <nav style={sidebarStyle}>
        <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#ecf0f1' }}>Admin</h3>
        
        {menuConfig.map((item, index) => {
          // Case 1: It's a Group (like Setting)
          if (item.isGroup) {
            // Filter children based on permissions
            const visibleChildren = item.children.filter(child => permissions[child.id]?.view);
            
            // If no children are visible, don't show the group header at all
            if (visibleChildren.length === 0) return null;

            return (
              <div key={index} style={{ marginTop: '10px' }}>
                <div style={groupHeaderStyle}>{item.label}</div>
                {visibleChildren.map(child => (
                  <Link key={child.id} to={child.path} style={navLinkStyle}>
                    {child.label}
                  </Link>
                ))}
              </div>
            );
          }

          // Case 2: It's a standard Link (Dashboard/Transactions)
          if (!permissions[item.id]?.view) return null;

          return (
            <Link key={item.id} to={item.path} style={navLinkStyle}>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <main style={{ flex: 1, padding: '10px', overflowY: 'auto', color: '#000' }}>
        <Outlet />
      </main>
    </div>
  );
}

// --- Styles ---
const sidebarStyle = {
  width: '180px',
  background: '#2c3e50',
  color: 'white',
  padding: '10px',
  display: 'flex',
  flexDirection: 'column',
  gap: '2px'
};

const groupHeaderStyle = {
  fontSize: '11px',
  textTransform: 'uppercase',
  color: '#95a5a6',
  padding: '5px 10px',
  letterSpacing: '1px',
  fontWeight: 'bold'
};

const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '6px 12px',
  fontSize: '14px',
  borderRadius: '2px',
  display: 'block',
  background: 'rgba(255,255,255,0.05)',
  marginBottom: '2px'
};