import React from 'react';
import { LayoutDashboard, Package, BarChart3, LogOut, Users } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Package size={20} />
        </div>
        <span className="sidebar-title">InventoryPro</span>
      </div>

      <nav className="sidebar-nav">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'inventory', label: 'Inventory', icon: Package },
          { id: 'suppliers', label: 'Suppliers', icon: Users },
          { id: 'reports', label: 'Reports', icon: BarChart3 },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`nav-button ${activeTab === item.id ? 'active' : ''}`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <button className="logout-button">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
