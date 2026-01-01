import React, { useState, useEffect } from 'react';
import { BarChart3 } from 'lucide-react';
import { fetchInventory } from '../services/api';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

const Reports = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data } = await fetchInventory();
      if (Array.isArray(data)) {
        setItems(data);
      } else if (data && Array.isArray(data.products)) {
        setItems(data.products);
      } else {
        setItems([]);
      }
    } catch (err) {
      console.error("Failed to fetch inventory", err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate category-wise data
  const categoryData = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { count: 0, value: 0 };
    }
    acc[item.category].count += 1;
    acc[item.category].value += item.price * item.quantity;
    return acc;
  }, {});

  const pieData = Object.entries(categoryData).map(([name, data]) => ({
    name: name || 'Uncategorized',
    value: data.count
  }));

  const barData = items
    .sort((a, b) => (b.price * b.quantity) - (a.price * a.quantity))
    .slice(0, 6)
    .map(i => ({
      name: i.name.length > 12 ? i.name.substring(0, 12) + '...' : i.name, 
      value: i.price * i.quantity
    }));

  if (loading) return (
    <div className="loading-container">
      <div className="loading-spinner">Loading reports...</div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="page-header" style={{marginBottom: '1.5rem'}}>
        <div>
          <h2>Analytics & Reports</h2>
          <p style={{color: '#64748b', fontSize: '0.875rem', marginTop: '0.25rem'}}>
            Visual insights into your inventory performance
          </p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-padding">
            <h3 className="chart-title">
              <BarChart3 size={20} style={{color: '#3b82f6'}} />
              Stock Distribution
            </h3>
            <div className="chart-container">
              {pieData.length === 0 ? (
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8', fontStyle: 'italic'}}>
                  No data available
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '14px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-padding">
            <h3 className="chart-title">
              <BarChart3 size={20} style={{color: '#10b981'}} />
              Value by Product
            </h3>
            <div className="chart-container">
              {barData.length === 0 ? (
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8', fontStyle: 'italic'}}>
                  No data available
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    layout="vertical" 
                    data={barData}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      width={100} 
                      tick={{fontSize: 12, fill: '#64748b'}}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '14px' }}
                      formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Value']}
                    />
                    <Bar dataKey="value" fill="#10B981" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
