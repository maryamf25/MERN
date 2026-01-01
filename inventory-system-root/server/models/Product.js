const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  minStock: { type: Number, default: 5 },
  supplier: { type: String }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
