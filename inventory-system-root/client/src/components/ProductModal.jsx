import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { fetchSuppliers } from '../services/api';

const ProductModal = ({ isOpen, onClose, onSave, editingItem }) => {
  const [suppliers, setSuppliers] = useState([]);
  const [formData, setFormData] = useState({
    name: editingItem?.name || '',
    sku: editingItem?.sku || '',
    category: editingItem?.category || '',
    price: editingItem?.price || '',
    quantity: editingItem?.quantity || '',
    minStock: editingItem?.minStock || 5,
    supplier: editingItem?.supplier || ''
  });

  useEffect(() => {
    if (isOpen) {
      loadSuppliers();
    }
  }, [isOpen]);

  const loadSuppliers = async () => {
    try {
      const { data } = await fetchSuppliers();
      setSuppliers(data);
    } catch (err) {
      console.error("Failed to fetch suppliers", err);
    }
  };

  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name || '',
        sku: editingItem.sku || '',
        category: editingItem.category || '',
        price: editingItem.price || '',
        quantity: editingItem.quantity || '',
        minStock: editingItem.minStock || 5,
        supplier: editingItem.supplier || ''
      });
    }
  }, [editingItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ name: '', sku: '', category: '', price: '', quantity: '', minStock: 5, supplier: '' });
  };

  const handleClose = () => {
    setFormData({ name: '', sku: '', category: '', price: '', quantity: '', minStock: 5, supplier: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">
            {editingItem ? 'Edit Product' : 'Add New Product'}
          </h3>
          <button onClick={handleClose} className="modal-close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-grid-2" style={{gap: 20}}>
            <div className="input-group">
              <label className="input-label">Product Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                placeholder="e.g. Laptop"
              />
            </div>
            <div className="input-group">
              <label className="input-label">SKU</label>
              <input
                type="text"
                required
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                className="input-field"
                placeholder="e.g. LAP-001"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Category</label>
              <input
                type="text"
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="input-field"
                placeholder="e.g. Electronics"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Supplier</label>
              <select
                value={formData.supplier}
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                className="input-field"
                style={{cursor: 'pointer'}}
              >
                <option value="">-- Select Supplier --</option>
                {suppliers.map((supplier) => (
                  <option key={supplier._id} value={supplier.name}>
                    {supplier.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-grid-2" style={{gap: 20, marginTop: 0}}>
            <div className="input-group">
              <label className="input-label">Price ($)</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Quantity</label>
              <input
                type="number"
                required
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Min Stock</label>
              <input
                type="number"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                className="input-field"
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingItem ? 'Save Changes' : 'Add Product'}
            </button>
            <button type="button" onClick={handleClose} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
