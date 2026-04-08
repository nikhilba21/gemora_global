import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import api from '../../lib/api';

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard-summary').then((res) => setSummary(res.data)).catch(() => {});
  }, []);

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 p-6 space-y-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white border rounded p-4">
            <p className="text-sm text-stone-500">Revenue</p>
            <p className="text-2xl font-semibold">${summary ? Number(summary.revenue).toFixed(2) : '0.00'}</p>
          </div>
          <div className="bg-white border rounded p-4">
            <p className="text-sm text-stone-500">Top Products</p>
            <p className="text-2xl font-semibold">{summary?.topProducts?.length || 0}</p>
          </div>
          <div className="bg-white border rounded p-4">
            <p className="text-sm text-stone-500">Countries</p>
            <p className="text-2xl font-semibold">{summary?.countryUsers?.length || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
