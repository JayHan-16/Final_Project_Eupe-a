import React, { useState, useEffect } from 'react';
import { getLocations, getUsers } from '../services/api';

const ItemForm = ({ onSubmit, itemToEdit, onCancel }) => {
  const [item, setItem] = useState({
    item_name: '',
    description: '',
    category: '',
    date_reported: new Date().toISOString().split('T')[0],
    status: 'lost',
    location: '',
    reported_by: '',
  });

  const [locations, setLocations] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const locData = await getLocations();
        const userData = await getUsers();
        setLocations(locData);
        setUsers(userData);
      } catch (err) {
        console.error('Error fetching form options:', err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (itemToEdit) {
      setItem(itemToEdit);
    } else {
      setItem({
        item_name: '',
        description: '',
        category: '',
        date_reported: new Date().toISOString().split('T')[0],
        status: 'lost',
        location: '',
        reported_by: '',
      });
    }
  }, [itemToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem({ ...item, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!item.item_name || !item.location || !item.reported_by) {
        alert('Please fill in all required fields');
        return;
    }
    onSubmit(item);
  };

  return (
    <div className="card">
      <h3>{itemToEdit ? 'Edit Item' : 'Report New Item'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Item Name *</label>
          <input type="text" name="item_name" value={item.item_name} onChange={handleChange} required placeholder="e.g., iPhone 13, Blue Backpack" />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={item.description} onChange={handleChange} placeholder="Describe the item..." />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <input type="text" name="category" value={item.category} onChange={handleChange} placeholder="e.g., Electronics" />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={item.status} onChange={handleChange}>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
              <option value="claimed">Claimed</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Location *</label>
            <input 
              type="text" 
              name="location" 
              value={item.location} 
              onChange={handleChange} 
              required 
              list="location-list"
              placeholder="e.g., Main Cafeteria" 
            />
            <datalist id="location-list">
              {locations.map(loc => (
                <option key={loc.location_id} value={loc.location_name} />
              ))}
            </datalist>
          </div>
          <div className="form-group">
            <label>Reported By *</label>
            <input 
              type="text" 
              name="reported_by" 
              value={item.reported_by} 
              onChange={handleChange} 
              required 
              list="user-list"
              placeholder="Your Name" 
            />
            <datalist id="user-list">
              {users.map(user => (
                <option key={user.user_id} value={user.name} />
              ))}
            </datalist>
          </div>
        </div>
        <div className="form-group">
          <label>Date Reported</label>
          <input type="date" name="date_reported" value={item.date_reported} onChange={handleChange} />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">{itemToEdit ? 'Update Item' : 'Report Item'}</button>
          {itemToEdit && <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>}
        </div>
      </form>
    </div>
  );
};


export default ItemForm;
