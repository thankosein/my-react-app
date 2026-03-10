import { useAuth } from '../../context/AuthContext';

export default function AuthGuard({ pageId, action, children }) {
  const { permissions } = useAuth();
  
  // Example: Check if permissions["page_types"]["new"] is true
  if (!permissions[pageId]?.[action]) return null;

  return <>{children}</>;
}