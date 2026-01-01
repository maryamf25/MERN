import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Trash2, Edit, Users, Mail, Phone, MapPin } from 'lucide-react';
import { fetchSuppliers, deleteSupplier } from '../services/api';

const Suppliers = ({ onEdit, onAdd }) => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const handleRefresh = () => loadData();
    window.addEventListener('refreshData', handleRefresh);
    return () => window.removeEventListener('refreshData', handleRefresh);
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const { data } = await fetchSuppliers();
      setSuppliers(data);
    } catch (err) {
      console.error("Failed to fetch suppliers", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this supplier?")) return;
    try {
      await deleteSupplier(id);
      loadData();
      window.dispatchEvent(new CustomEvent('showToast', { detail: { toast: 'Supplier deleted successfully' } }));
    } catch (err) {
      console.error("Failed to delete supplier", err);
      window.dispatchEvent(new CustomEvent('showToast', { detail: { toast: 'Failed to delete supplier' } }));
    }
  };

  const filteredSuppliers = useMemo(() => {
    if (!searchTerm) return suppliers;
    const search = searchTerm.toLowerCase();
    return suppliers.filter(supplier => 
      supplier.name?.toLowerCase().includes(search) ||
      supplier.email?.toLowerCase().includes(search) ||
      supplier.phone?.toLowerCase().includes(search)
    );
  }, [suppliers, searchTerm]);

  if (loading) return (
    <div className="loading-container">
      <div className="loading-spinner">Loading suppliers...</div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Supplier Management</h2>
          <div className="page-subtitle">Manage your suppliers and contacts</div>
        </div>
        <button onClick={onAdd} className="btn btn-primary" style={{minWidth: 130}}>
          <Plus size={16} /> Add Supplier
        </button>
      </div>

      <div className="card" style={{padding: 0}}>
        <div className="card-padding" style={{paddingBottom: 0}}>
          <div className="toolbar" style={{padding: 0, border: 'none', display: 'flex', gap: 16, alignItems: 'center'}}>
            <div style={{flex: 1, position: 'relative'}}>
              <Search size={18} style={{position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8'}} />
              <input
                type="text"
                placeholder="Search by name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                style={{paddingLeft: 38, height: 40, border: '1px solid #e2e8f0', background: '#f8fafc'}}
              />
            </div>
          </div>
        </div>

        <div className="table-container" style={{padding: 0}}>
          <table className="table" style={{margin: 0}}>
            <thead>
              <tr>
                <th>SUPPLIER NAME</th>
                <th>CONTACT INFO</th>
                <th>ADDRESS</th>
                <th>NOTES</th>
                <th style={{textAlign: 'right'}}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuppliers.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{fontWeight: 600, color: '#1e293b', padding: '2.5rem 1.5rem'}}>
                    {searchTerm ? 'No suppliers found matching your search.' : 'No suppliers found. Try adding one!'}
                  </td>
                </tr>
              ) : (
                filteredSuppliers.map((supplier) => (
                  <tr key={supplier._id}>
                    <td>
                      <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                        <div style={{width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5'}}>
                          <Users size={20} />
                        </div>
                        <div style={{fontWeight: 600, color: '#1e293b'}}>{supplier.name}</div>
                      </div>
                    </td>
                    <td>
                      <div style={{display: 'flex', flexDirection: 'column', gap: '0.25rem'}}>
                        {supplier.email && (
                          <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569'}}>
                            <Mail size={14} style={{color: '#94a3b8'}} />
                            {supplier.email}
                          </div>
                        )}
                        {supplier.phone && (
                          <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569'}}>
                            <Phone size={14} style={{color: '#94a3b8'}} />
                            {supplier.phone}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      {supplier.address ? (
                        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#475569'}}>
                          <MapPin size={14} style={{color: '#94a3b8'}} />
                          {supplier.address}
                        </div>
                      ) : (
                        <span style={{fontSize: '0.875rem', color: '#94a3b8', fontStyle: 'italic'}}>No address</span>
                      )}
                    </td>
                    <td>
                      {supplier.notes ? (
                        <div style={{fontSize: '0.875rem', color: '#475569', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>
                          {supplier.notes}
                        </div>
                      ) : (
                        <span style={{fontSize: '0.875rem', color: '#94a3b8', fontStyle: 'italic'}}>No notes</span>
                      )}
                    </td>
                    <td>
                      <div style={{display: 'flex', justifyContent: 'flex-end', gap: '0.5rem'}}>
                        <button 
                          onClick={() => onEdit(supplier)} 
                          className="btn btn-icon blue"
                          title="Edit"
                        >
                          <Edit size={16}/>
                        </button>
                        <button 
                          onClick={() => handleDelete(supplier._id)} 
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

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24, color: '#64748b' }}>
        Total Suppliers: <strong style={{marginLeft: '0.5rem', color: '#1e293b'}}>{filteredSuppliers.length}</strong>
      </div>
    </div>
  );
};

export default Suppliers;
