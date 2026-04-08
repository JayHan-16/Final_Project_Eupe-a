const db = require('../config/db');

// @desc    Get all items
exports.getAllItems = async (req, res) => {
  try {
    const sql = `
      SELECT 
        i.*, 
        l.location_name as location, 
        u.name as reported_by
      FROM ITEM i
      LEFT JOIN LOCATION l ON i.location = l.location_id OR i.location = l.location_name
      LEFT JOIN USER u ON i.reported_by = u.user_id OR i.reported_by = u.name
      ORDER BY i.date_reported DESC
    `;
    const [rows] = await db.query(sql);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Get item by ID
exports.getItemById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM ITEM WHERE item_id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Item not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Create new item
exports.createItem = async (req, res) => {
  const { item_name, description, category, date_reported, status, location, reported_by } = req.body;
  
  if (!item_name || !location || !reported_by) {
    return res.status(400).json({ message: 'Item name, location, and reporter are required.' });
  }

  try {
    const sql = `INSERT INTO ITEM (item_name, description, category, date_reported, status, location, reported_by) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const [result] = await db.query(sql, [item_name, description, category, date_reported, status || 'lost', location, reported_by]);
    res.status(201).json({ item_id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Update item
exports.updateItem = async (req, res) => {
  const { item_name, description, category, date_reported, status, location, reported_by } = req.body;
  
  if (!item_name || !location || !reported_by) {
    return res.status(400).json({ message: 'Item name, location, and reporter are required.' });
  }

  try {
    const sql = `UPDATE ITEM SET 
                 item_name = ?, description = ?, category = ?, 
                 date_reported = ?, status = ?, location = ?, reported_by = ? 
                 WHERE item_id = ?`;
    const [result] = await db.query(sql, [item_name, description, category, date_reported, status, location, reported_by, req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// @desc    Delete item
exports.deleteItem = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM ITEM WHERE item_id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Get all locations
exports.getLocations = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM LOCATION');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// @desc    Get all users
exports.getUsers = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT user_id, name FROM USER');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
