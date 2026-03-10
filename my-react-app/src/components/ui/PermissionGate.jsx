import React from 'react';
import { useAuth } from '../../context/AuthContext';

export default function PermissionGate({ 
  permission, 
  action = 'view', 
  children, 
  showModal = true // New prop to toggle behavior
}) {
  const { permissions } = useAuth();
  const modulePermission = permissions[permission];
  const hasAccess = modulePermission && modulePermission[action] === true;

  if (hasAccess) return <>{children}</>;

  // If no access and showModal is true, we "Lock" the feature
  if (showModal) {
    const handleLockedClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      alert(`Access Denied: You do not have permission to ${action} in ${permission}.`);
      // In a real app, you'd trigger a nice Bootstrap Modal here
    };

    return (
      <div 
        onClickCapture={handleLockedClick} 
        style={{ cursor: 'not-allowed', opacity: 0.6 }}
      >
        {/* We disable pointer events on children so they can't be clicked */}
        <div style={{ pointerEvents: 'none' }}>
          {children}
        </div>
      </div>
    );
  }

  return null; // Totally hidden if showModal is false
}