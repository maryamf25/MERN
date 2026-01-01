import React, { useState } from 'react';
import { X } from 'lucide-react';

const SupplierModal = ({ isOpen, onClose, onSave, editingSupplier }) => {
  const [formData, setFormData] = useState({
    name: editingSupplier?.name || '',
    email: editingSupplier?.email || '',
    phone: editingSupplier?.phone || '',
    address: editingSupplier?.address || '',
    notes: editingSupplier?.notes || ''
  });

  React.useEffect(() => {
    if (editingSupplier) {
      setFormData({
        name: editingSupplier.name || '',
        email: editingSupplier.email || '',
        phone: editingSupplier.phone || '',
        address: editingSupplier.address || '',
        notes: editingSupplier.notes || ''
      });
    }
  }, [editingSupplier]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ name: '', email: '', phone: '', address: '', notes: '' });
  };

  const handleClose = () => {
    setFormData({ name: '', email: '', phone: '', address: '', notes: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">
            {editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}
          </h3>
          <button onClick={handleClose} className="modal-close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-grid-2" style={{gap: 20}}>
            <div className="input-group">
              <label className="input-label">Supplier Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                placeholder="e.g. TechSupply Inc."
              />
            </div>
            <div className="input-group">
              <label className="input-label">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                placeholder="e.g. contact@techsupply.com"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="e.g. +1 234 567 8900"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="input-field"
                placeholder="e.g. 123 Main St, City, State"
              />
            </div>
          </div>
          <div className="input-group" style={{marginTop: 0}}>
            <label className="input-label">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="input-field"
              placeholder="Additional notes about this supplier..."
              rows="3"
              style={{resize: 'vertical', fontFamily: 'inherit'}}
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingSupplier ? 'Save Changes' : 'Add Supplier'}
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

export default SupplierModal;
