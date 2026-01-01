import React, { useState, useEffect } from 'react';
import { Package, TrendingUp, AlertCircle, DollarSign, ShoppingCart } from 'lucide-react';
import { fetchInventory } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


const Dashboard = ({ activeTab }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('sales');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (activeTab === 'dashboard') {
      setSales(() => {
        const saved = localStorage.getItem('sales');
        return saved ? JSON.parse(saved) : [];
      });
    }
  }, [activeTab]);

  useEffect(() => {
    loadData();
    window.addEventListener('productSold', handleProductSoldEvent);
    window.addEventListener('productUpdated', loadData);
    window.addEventListener('productDeleted', loadData);
    window.addEventListener('productAdded', loadData);
    return () => {
      window.removeEventListener('productSold', handleProductSoldEvent);
      window.removeEventListener('productUpdated', loadData);
      window.removeEventListener('productDeleted', loadData);
      window.removeEventListener('productAdded', loadData);
    };
  }, []);

  const handleProductSoldEvent = (e) => {
    if (e.detail && e.detail.name && e.detail.price) {
      const newSale = { name: e.detail.name, price: e.detail.price, date: new Date().toISOString() };
      setSales((prev) => {
        const updated = [newSale, ...prev].slice(0, 20);
        localStorage.setItem('sales', JSON.stringify(updated));
        return updated;
      });
    }
  };

  const loadData = async () => {
    try {
      // Fetch ALL products without pagination for accurate metrics
      const { data } = await fetchInventory({ limit: 10000 });
      if (Array.isArray(data)) {
        setItems(data);
        setTotalCount(data.length);
      } else if (data && Array.isArray(data.products)) {
        setItems(data.products);
        setTotalCount(data.total || data.products.length); // Use backend total count
      } else {
        setItems([]);
        setTotalCount(0);
      }
    } catch (err) {
      console.error("Failed to fetch inventory", err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate metrics
  const totalProducts = totalCount; // Use backend count
  const activeProducts = items.filter(item => item.quantity > 0);
  const totalValue = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const lowStockItems = items.filter(item => item.quantity <= item.minStock && item.quantity > 0);
  const totalStock = items.reduce((sum, item) => sum + item.quantity, 0);
  const outOfStockItems = items.filter(item => item.quantity === 0);

  if (loading) return (
    <div className="loading-container">
      <div className="loading-spinner">Loading dashboard...</div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="stats-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'}}>
        <div className="stat-card">
          <div className="stat-info">
            <p>Total Products</p>
            <h3>{totalProducts}</h3>
          </div>
          <div className="stat-icon blue">
            <Package size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>Total Inventory Value</p>
            <h3>${totalValue.toFixed(2)}</h3>
          </div>
          <div className="stat-icon green">
            <DollarSign size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>Total Units</p>
            <h3>{totalStock}</h3>
            <small style={{fontSize: '0.75rem', color: '#6b7280'}}>All quantities</small>
          </div>
          <div className="stat-icon" style={{backgroundColor: '#fef3c7', color: '#f59e0b'}}>
            <ShoppingCart size={24} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <p>Low Stock Alerts</p>
            <h3>{lowStockItems.length}</h3>
          </div>
          <div className="stat-icon red">
            <AlertCircle size={24} />
          </div>
        </div>

        
      </div>

      <div className="grid-2">
        <div className="card" style={{gridColumn: 'span 2'}}>
          <div className="card-padding">
            <h3 className="chart-title">
              <TrendingUp size={20} style={{color: '#3b82f6'}} />
              Sales Overview
            </h3>
            <div className="chart-container">
              {sales.length === 0 ? (
                <div className="loading-container">
                  <p style={{color: '#94a3b8', fontStyle: 'italic'}}>No recent sales.</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sales.slice(0, 7).map(sale => ({
                    name: sale.name.length > 10 ? sale.name.substring(0, 10) : sale.name,
                    value: sale.price
                  }))}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Tooltip 
                      cursor={{ fill: '#f1f5f9' }} 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '14px' }}
                      formatter={(value) => [`$${Number(value).toFixed(2)}`, 'value']}
                    />
                    <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-padding">
            <h3 className="font-bold" style={{fontSize: '1.125rem', marginBottom: '1rem'}}>Recent Activity</h3>
            <div className="space-y-4">
              {sales.length === 0 ? (
                <p style={{fontSize: '0.875rem', color: '#94a3b8', fontStyle: 'italic'}}>No recent sales.</p>
              ) : (
                sales.slice(0, 5).map((sale, idx) => (
                  <div key={idx} style={{display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid #f8fafc'}}>
                    <div style={{width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981'}}>
                      <DollarSign size={14} />
                    </div>
                    <div style={{flex: 1}}>
                      <p style={{fontSize: '0.875rem', fontWeight: 500, color: '#1e293b'}}>Sold {sale.name}</p>
                      <p style={{fontSize: '0.75rem', color: '#64748b'}}>{new Date(sale.date).toLocaleString()}</p>
                    </div>
                    <span style={{fontSize: '0.875rem', fontWeight: 600, color: '#10b981'}}>+${Number(sale.price).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
