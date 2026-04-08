import React, { useState, useEffect } from 'react';
import { getItems, createItem, updateItem, deleteItem } from './services/api';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'manage'

  useEffect(() => {
    fetchItems();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = await getItems();
      setItems(data);
    } catch (error) {
      showNotification('Error fetching items', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (item) => {
    try {
      if (itemToEdit) {
        await updateItem(item.item_id, item);
        showNotification('Item updated successfully!');
      } else {
        await createItem(item);
        showNotification('Item reported successfully!');
      }
      setItemToEdit(null);
      fetchItems();
    } catch (error) {
      showNotification('Error saving item. Please check inputs.', 'error');
    }
  };

  const handleEdit = (item) => {
    setItemToEdit(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await deleteItem(id);
        showNotification('Item deleted successfully!');
        fetchItems();
      } catch (error) {
        showNotification('Error deleting item.', 'error');
      }
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <nav className="top-nav">
          <div className="logo">
             🏫 <span className="logo-text">Campus Recover</span>
          </div>
          <ul className="nav-links">
            <li className={currentView === 'dashboard' ? 'active' : ''} onClick={() => setCurrentView('dashboard')}>Dashboard</li>
            <li className={currentView === 'manage' ? 'active' : ''} onClick={() => setCurrentView('manage')}>Reports</li>
          </ul>
        </nav>
        <div className="header-content">
          <h1>Lost & Found Campus Management</h1>
          <p>Help our community reconnect with lost belongings.</p>
        </div>
      </header>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <main className="app-main">
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
            <p>Loading records...</p>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' ? (
              <Dashboard items={items} />
            ) : (
              <div className="manage-view">
                <div className="sidebar">
                  <ItemForm 
                    onSubmit={handleCreateOrUpdate} 
                    itemToEdit={itemToEdit} 
                    onCancel={() => setItemToEdit(null)} 
                  />
                </div>
                
                <div className="content">
                  <ItemList 
                    items={items} 
                    onEdit={handleEdit} 
                    onDelete={handleDelete} 
                  />
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Lost and Found Campus Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
