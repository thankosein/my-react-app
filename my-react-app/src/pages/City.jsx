import React from 'react';
import CityManager from '../features/cities/CityManager';

export default function CityPage() {
  return (
    <section>
      <div className="mb-4">
        <h1 className="h2">Geography Management</h1>
        <p className="text-muted">Manage cities and regional data</p>
      </div>
      
      <CityManager />
    </section>
  );
}