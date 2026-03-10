import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
// Import your custom hooks

import { useCategories } from '../context/CategoryContext';
import { useTypes } from '../context/TypeContext';
import { useTransactions } from '../context/TransactionContext';
export default function Dashboard() {
  // Pull real-time data from Context instead of localStorage
  const { transactions } = useTransactions();
  const { categories } = useCategories();
  const { types } = useTypes();

  return (
    <div style={{ padding: '20px' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50', margin: 0 }}>System Dashboard</h1>
        <p style={{ color: '#7f8c8d' }}>Welcome back! Here is an overview of your data.</p>
      </header>

      {/* Summary Cards Row */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px', 
        marginBottom: '40px' 
      }}>
        {/* We use .length directly on the context arrays */}
        <StatCard title="Transactions" count={transactions.length} color="#1abc9c" link="/transactions" />

        <StatCard 
          title="Total Categories" 
          count={categories.length} 
          color="#3498db" 
          link="/categories" 
        />
        <StatCard 
          title="Total Types" 
          count={types.length} 
          color="#e67e22" 
          link="/types" 
        />
      </div>

      {/* Quick Actions Section */}
      <section style={{ 
        background: 'white', 
        padding: '25px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)' 
      }}>
        <h3 style={{ marginTop: 0 }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
          <Link to="/categories">
            <Button variant="primary">Manage Categories</Button>
          </Link>
          <Link to="/types">
            <Button variant="secondary">Manage Types</Button>
          </Link>

          <Link to="/transactions"><Button variant="primary">New Transaction</Button></Link>
        </div>
      </section>
    </div>
  );
}

// Internal Helper Component for the Stats
function StatCard({ title, count, color, link }) {
  return (
    <div style={{ 
      background: 'white', 
      padding: '20px', 
      borderRadius: '8px', 
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      borderLeft: `5px solid ${color}`
    }}>
      <h4 style={{ 
        margin: 0, 
        color: '#7f8c8d', 
        fontSize: '14px', 
        textTransform: 'uppercase' 
      }}>{title}</h4>
      <p style={{ 
        fontSize: '32px', 
        fontWeight: 'bold', 
        margin: '10px 0', 
        color: '#2c3e50' 
      }}>{count}</p>
      <Link to={link} style={{ 
        color: color, 
        textDecoration: 'none', 
        fontSize: '13px', 
        fontWeight: 'bold' 
      }}>
        View Details →
      </Link>
    </div>
  );
}