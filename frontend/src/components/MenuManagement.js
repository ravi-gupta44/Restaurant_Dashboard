import React, { useState, useEffect } from 'react';
import { menuAPI } from '../utils/api';
import useDebounce from '../hooks/useDebounce';
import MenuForm from './MenuForm';
import Toast from './Toast';

function MenuManagement() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState(null);

  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    fetchMenuItems();
  }, [debouncedSearch, categoryFilter, availabilityFilter]);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      let response;

      if (debouncedSearch.trim()) {
        response = await menuAPI.search(debouncedSearch);
      } else {
        const params = {};
        if (categoryFilter) params.category = categoryFilter;
        if (availabilityFilter) params.availability = availabilityFilter;
        response = await menuAPI.getAll(params);
      }

      setMenuItems(response.data.data);
    } catch (error) {
      console.error('Error fetching menu items:', error);
      showToast('Error fetching menu items', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await menuAPI.delete(id);
      showToast('Menu item deleted successfully', 'success');
      fetchMenuItems();
    } catch (error) {
      console.error('Error deleting menu item:', error);
      showToast('Error deleting menu item', 'error');
    }
  };

  const handleToggleAvailability = async (item) => {
    // Optimistic UI update
    setMenuItems(prevItems =>
      prevItems.map(i =>
        i._id === item._id ? { ...i, isAvailable: !i.isAvailable } : i
      )
    );

    try {
      await menuAPI.toggleAvailability(item._id);
      showToast('Availability updated successfully', 'success');
    } catch (error) {
      console.error('Error toggling availability:', error);
      // Revert on error
      setMenuItems(prevItems =>
        prevItems.map(i =>
          i._id === item._id ? { ...i, isAvailable: !i.isAvailable } : i
        )
      );
      showToast('Error updating availability', 'error');
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingItem) {
        await menuAPI.update(editingItem._id, formData);
        showToast('Menu item updated successfully', 'success');
      } else {
        await menuAPI.create(formData);
        showToast('Menu item created successfully', 'success');
      }
      setShowModal(false);
      fetchMenuItems();
    } catch (error) {
      console.error('Error saving menu item:', error);
      showToast('Error saving menu item', 'error');
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">
          <span>📋</span> Menu Management
        </h2>
        <p className="page-subtitle">Manage your restaurant menu items</p>
      </div>

      <div className="controls-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name or ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <select
            className="filter-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Appetizer">Appetizer</option>
            <option value="Main Course">Main Course</option>
            <option value="Dessert">Dessert</option>
            <option value="Beverage">Beverage</option>
          </select>

          <select
            className="filter-select"
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
          >
            <option value="">All Items</option>
            <option value="true">Available Only</option>
            <option value="false">Unavailable Only</option>
          </select>

          <button className="btn btn-primary" onClick={handleAddNew}>
            <span>➕</span> Add New Item
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : menuItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🍽️</div>
          <p className="empty-state-text">No menu items found</p>
        </div>
      ) : (
        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item._id} className="menu-card">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="menu-card-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}

              <div
                className={`availability-badge ${
                  item.isAvailable ? 'badge-available' : 'badge-unavailable'
                }`}
              >
                {item.isAvailable ? '✓ Available' : '✗ Unavailable'}
              </div>

              <div className="menu-card-content">
                <div className="menu-card-header">
                  <div>
                    <h3 className="menu-card-title">{item.name}</h3>
                    <span className="menu-card-category">{item.category}</span>
                  </div>
                  <div className="menu-card-price">₹{item.price}</div>
                </div>

                {item.description && (
                  <p className="menu-card-description">{item.description}</p>
                )}

                <div className="menu-card-info">
                  <span>⏱️ {item.preparationTime} min</span>
                  {item.ingredients && item.ingredients.length > 0 && (
                    <span>🥘 {item.ingredients.length} ingredients</span>
                  )}
                </div>

                <div className="menu-card-actions">
                  <button
                    className={`btn btn-small ${
                      item.isAvailable ? 'btn-secondary' : 'btn-success'
                    }`}
                    onClick={() => handleToggleAvailability(item)}
                  >
                    {item.isAvailable ? '⏸️ Mark Unavailable' : '▶️ Mark Available'}
                  </button>
                  <button
                    className="btn btn-small btn-primary"
                    onClick={() => handleEdit(item)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-small btn-danger"
                    onClick={() => handleDelete(item._id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <MenuForm
          item={editingItem}
          onClose={() => setShowModal(false)}
          onSubmit={handleFormSubmit}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

export default MenuManagement;