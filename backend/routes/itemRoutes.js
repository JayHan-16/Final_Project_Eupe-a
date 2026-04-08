const express = require('express');
const router = express.Router();
const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getLocations,
  getUsers
} = require('../controllers/itemController');

router.route('/')
  .get(getAllItems)
  .post(createItem);

router.route('/locations')
  .get(getLocations);

router.route('/users')
  .get(getUsers);

router.route('/:id')
  .get(getItemById)
  .put(updateItem)
  .delete(deleteItem);

module.exports = router;
