import React, { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Edit, AlertTriangle, Filter, DollarSign } from 'lucide-react';
import { fetchInventory, deleteItem, updateItem } from '../services/api';


const Inventory = ({ onEdit, onAdd }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const PAGE_SIZE = 5;

  useEffect(() => {
    loadData();
  }, [page, searchTerm]);

  useEffect(() => {
    const handleRefresh = () => loadData();
    window.addEventListener('refreshData', handleRefresh);
    return () => window.removeEventListener('refreshData', handleRefresh);
  }, [page, searchTerm]);

  const loadData = async () => {
    setLoading(true);
    try {
      const { data } = await fetchInventory({ page, limit: PAGE_SIZE, search: searchTerm });
      if (Array.isArray(data)) {
        setItems(data);
        setTotalPages(1);
        setTotal(data.length);
      } else {
        setItems(data.products);
        setTotalPages(data.pages);
        setTotal(data.total);
      }
    } catch (err) {
      console.error("Failed to fetch inventory", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSell = async (item) => {
    if (item.quantity <= 0) {
      window.dispatchEvent(new CustomEvent('showToast', { detail: { toast: 'No stock left to sell!' } }));
      return;
    }
    try {
      const updated = { ...item, quantity: item.quantity - 1 };
      await updateItem(item._id, { quantity: updated.quantity });
      await loadData();

      const sale = { name: item.name, price: item.price, date: new Date().toISOString() };
      const prevSales = JSON.parse(localStorage.getItem('sales') || '[]');
      const updatedSales = [sale, ...prevSales].slice(0, 20);
      localStorage.setItem('sales', JSON.stringify(updatedSales));

      window.dispatchEvent(new CustomEvent('productSold', { detail: sale }));
      window.dispatchEvent(new CustomEvent('showToast', { detail: { toast: `Sold 1 unit of ${item.name}` } }));
    } catch (err) {
      window.dispatchEvent(new CustomEvent('showToast', { detail: { toast: 'Failed to sell product.' } }));
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this item?")) return;
    try {
      await deleteItem(id);
      loadData();
      // Notify dashboard to refresh
      window.dispatchEvent(new CustomEvent('productDeleted'));
      window.dispatchEvent(new CustomEvent('showToast', { detail: { toast: 'Product deleted successfully' } }));
    } catch (err) {
      console.error("Failed to delete item", err);
      alert("Failed to delete item");
    }
  };




  if (loading) return (
    <div className="loading-container">
      <div className="loading-spinner">Loading inventory...</div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Inventory Management</h2>
          <div className="page-subtitle">Manage your products and stock levels</div>
        </div>
        <button onClick={onAdd} className="btn btn-primary" style={{minWidth: 130}}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="card" style={{padding: 0}}>
        <div className="card-padding" style={{paddingBottom: 0}}>
          <div className="toolbar" style={{padding: 0, border: 'none', display: 'flex', gap: 16, alignItems: 'center'}}>
            <div style={{flex: 1, position: 'relative'}}>
              <Search size={18} style={{position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8'}} />
              <input
                type="text"
                placeholder="Search by name, SKU, or category..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
                className="search-input"
                style={{paddingLeft: 38, height: 40, border: '1px solid #e2e8f0', background: '#f8fafc'}}
              />
            </div>
            <button className="btn btn-secondary" style={{height: 40, minWidth: 80}}>
              <Filter size={18} /> Filter
            </button>
          </div>
        </div>

        <div className="table-container" style={{padding: 0}}>
          <table className="table" style={{margin: 0}}>
            <thead>
              <tr>
                <th>PRODUCT NAME</th>
                <th>SKU / CATEGORY</th>
                <th>PRICE</th>
                <th>STOCK</th>
                <th>STATUS</th>
                <th style={{textAlign: 'right'}}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{fontWeight: 600, color: '#1e293b', padding: '2.5rem 1.5rem'}}>
                    No products found. Try adding one!
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div style={{fontWeight: 600, color: '#1e293b'}}>{item.name}</div>
                      {item.supplier && <div style={{fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.125rem'}}>{item.supplier}</div>}
                    </td>
                    <td>
                      <div style={{fontSize: '0.875rem', color: '#475569'}}>{item.sku}</div>
                      <div style={{fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.125rem'}}>{item.category}</div>
                    </td>
                    <td>
                      <div style={{fontWeight: 600, color: '#1e293b'}}>${item.price.toFixed(2)}</div>
                    </td>
                    <td>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                        <span style={{fontWeight: 500}}>{item.quantity}</span>
                        {item.quantity <= item.minStock && (
                          <AlertTriangle size={16} style={{color: '#f59e0b'}} />
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${item.quantity <= item.minStock ? 'badge amber' : 'badge green'}`}>{item.quantity <= item.minStock ? 'Low Stock' : 'In Stock'}</span>
                    </td>
                    <td>
                      <div style={{display: 'flex', justifyContent: 'flex-end', gap: '0.5rem'}}>
                        <button 
                          onClick={() => handleSell(item)}
                          className="btn btn-icon green"
                          title="Sell"
                        >
                          <DollarSign size={16}/>
                        </button>
                        <button 
                          onClick={() => onEdit(item)} 
                          className="btn btn-icon blue"
                          title="Edit"
                        >
                          <Edit size={16}/>
                        </button>
                        <button 
                          onClick={() => handleDelete(item._id)} 
                          className="btn btn-icon red"
                          title="Delete"
                        >
                          <Trash2 size={16}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
        <button
          className="btn btn-secondary"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          style={{ marginRight: 8 }}
        >
          Previous
        </button>
        <span style={{ alignSelf: 'center', fontWeight: 500 }}>
          Page {page} of {totalPages} ({total} items)
        </span>
        <button
          className="btn btn-secondary"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          style={{ marginLeft: 8 }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Inventory;
