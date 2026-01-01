import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Inventory from './pages/Inventory';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Suppliers from './pages/Suppliers';
import ProductModal from './components/ProductModal';
import SupplierModal from './components/SupplierModal';
import ErrorBoundary from './components/ErrorBoundary';
import { createItem, updateItem, createSupplier, updateSupplier } from './services/api';
import './App.css';


function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [toast, setToast] = useState(null);

  React.useEffect(() => {
    const handler = (e) => {
      if (e.detail && e.detail.toast) {
        setToast(e.detail.toast);
        setTimeout(() => setToast(null), 2000);
      }
    };
    window.addEventListener('showToast', handler);
    return () => window.removeEventListener('showToast', handler);
  }, []);

  const handleSave = async (formData) => {
    try {
      if (editingItem) {
        await updateItem(editingItem._id, formData);
        setToast("Product updated successfully");
        // Notify dashboard to refresh
        window.dispatchEvent(new CustomEvent('productUpdated'));
      } else {
        await createItem(formData);
        setToast("Product added successfully");
        // Notify dashboard to refresh
        window.dispatchEvent(new CustomEvent('productAdded'));
      }
      setIsModalOpen(false);
      setEditingItem(null);
      // Trigger refresh event for components
      window.dispatchEvent(new CustomEvent('refreshData'));
    } catch (error) {
      console.error("Error saving product:", error);
      setToast(error.response?.data?.message || "Error saving product");
    }
  };

  const handleAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleAddSupplier = () => {
    setEditingSupplier(null);
    setIsSupplierModalOpen(true);
  };

  const handleEditSupplier = (supplier) => {
    setEditingSupplier(supplier);
    setIsSupplierModalOpen(true);
  };

  const handleSaveSupplier = async (formData) => {
    try {
      if (editingSupplier) {
        await updateSupplier(editingSupplier._id, formData);
        setToast("Supplier updated successfully");
      } else {
        await createSupplier(formData);
        setToast("Supplier added successfully");
      }
      setIsSupplierModalOpen(false);
      setEditingSupplier(null);
      // Trigger refresh event for components
      window.dispatchEvent(new CustomEvent('refreshData'));
    } catch (error) {
      console.error("Error saving supplier:", error);
      setToast(error.response?.data?.message || "Error saving supplier");
    }
  };

  const handleCloseSupplierModal = () => {
    setIsSupplierModalOpen(false);
    setEditingSupplier(null);
  };

  return (
    <ErrorBoundary>
      <div className="app-container">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="main-content">
          {activeTab === 'dashboard' && <Dashboard activeTab={activeTab} />}
          {activeTab === 'inventory' && (
            <Inventory 
              onAdd={handleAdd}
              onEdit={handleEdit}
            />
          )}
          {activeTab === 'suppliers' && (
            <Suppliers 
              onAdd={handleAddSupplier}
              onEdit={handleEditSupplier}
            />
          )}
          {activeTab === 'reports' && <Reports />}
        </main>
        <ProductModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSave}
          editingItem={editingItem}
        />
        <SupplierModal
          isOpen={isSupplierModalOpen}
          onClose={handleCloseSupplierModal}
          onSave={handleSaveSupplier}
          editingSupplier={editingSupplier}
        />
        {toast && (
          <div className={`alert success`} style={{position: 'fixed', top: 24, right: 24, zIndex: 1000}}>
            {toast}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
