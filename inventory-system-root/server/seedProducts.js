const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Supplier = require('./models/Supplier');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/inventory';

const suppliers = [
  { 
    name: 'TechWorld Inc.', 
    email: 'contact@techworld.com', 
    phone: '+1 (555) 123-4567', 
    address: '123 Tech Street, Silicon Valley, CA 94025',
    notes: 'Primary electronics supplier with excellent delivery times'
  },
  { 
    name: 'Global Electronics Ltd.', 
    email: 'sales@globalelectronics.com', 
    phone: '+1 (555) 234-5678', 
    address: '456 Commerce Ave, New York, NY 10001',
    notes: 'Competitive pricing on bulk orders'
  },
  { 
    name: 'Audio Masters Co.', 
    email: 'info@audiomasters.com', 
    phone: '+1 (555) 345-6789', 
    address: '789 Sound Boulevard, Nashville, TN 37203',
    notes: 'Specializes in audio equipment and accessories'
  },
  { 
    name: 'Computer Wholesale Hub', 
    email: 'orders@computerhub.com', 
    phone: '+1 (555) 456-7890', 
    address: '321 Digital Drive, Austin, TX 78701',
    notes: 'Wide selection of laptops and computer parts'
  },
  { 
    name: 'Camera Pro Distributors', 
    email: 'support@camerapro.com', 
    phone: '+1 (555) 567-8901', 
    address: '654 Lens Lane, Los Angeles, CA 90001',
    notes: 'Expert in photography equipment and cameras'
  },
  { 
    name: 'Smart Devices Direct', 
    email: 'hello@smartdevices.com', 
    phone: '+1 (555) 678-9012', 
    address: '987 Innovation Way, Seattle, WA 98101',
    notes: 'Fast shipping on smartphones and tablets'
  },
  { 
    name: 'Premium Tech Supplies', 
    email: 'sales@premiumtech.com', 
    phone: '+1 (555) 789-0123', 
    address: '147 Enterprise Parkway, Boston, MA 02101',
    notes: 'High-end electronics and premium brands'
  },
  { 
    name: 'Accessory World', 
    email: 'info@accessoryworld.com', 
    phone: '+1 (555) 890-1234', 
    address: '258 Gadget Street, Miami, FL 33101',
    notes: 'Specializes in tech accessories and peripherals'
  }
];

const products = [
  { name: 'Apple iPhone 14', sku: 'IP14', category: 'Electronics', price: 999, quantity: 10, minStock: 2, supplier: 'TechWorld Inc.' },
  { name: 'Samsung Galaxy S23', sku: 'SGS23', category: 'Electronics', price: 899, quantity: 15, minStock: 3, supplier: 'Global Electronics Ltd.' },
  { name: 'Sony WH-1000XM4', sku: 'SONYXM4', category: 'Audio', price: 349, quantity: 20, minStock: 5, supplier: 'Audio Masters Co.' },
  { name: 'Logitech MX Master 3', sku: 'LOGMX3', category: 'Accessories', price: 99, quantity: 25, minStock: 4, supplier: 'Accessory World' },
  { name: 'Dell XPS 13', sku: 'DELLXPS13', category: 'Computers', price: 1299, quantity: 8, minStock: 2, supplier: 'Computer Wholesale Hub' },
  { name: 'HP Envy 15', sku: 'HPENVY15', category: 'Computers', price: 1199, quantity: 12, minStock: 3, supplier: 'Computer Wholesale Hub' },
  { name: 'Canon EOS R5', sku: 'CANONR5', category: 'Cameras', price: 3899, quantity: 5, minStock: 1, supplier: 'Camera Pro Distributors' },
  { name: 'Nikon Z6 II', sku: 'NIKONZ6', category: 'Cameras', price: 1999, quantity: 7, minStock: 2, supplier: 'Camera Pro Distributors' },
  { name: 'Apple AirPods Pro', sku: 'AIRPODSPRO', category: 'Audio', price: 249, quantity: 30, minStock: 6, supplier: 'TechWorld Inc.' },
  { name: 'Google Pixel 7', sku: 'PIXEL7', category: 'Electronics', price: 799, quantity: 18, minStock: 3, supplier: 'Smart Devices Direct' },
  { name: 'JBL Flip 6', sku: 'JBLFLIP6', category: 'Audio', price: 129, quantity: 22, minStock: 5, supplier: 'Audio Masters Co.' },
  { name: 'Asus ROG Strix', sku: 'ASUSROG', category: 'Computers', price: 1599, quantity: 6, minStock: 2, supplier: 'Premium Tech Supplies' },
  { name: 'Microsoft Surface Pro 8', sku: 'SURFACE8', category: 'Computers', price: 1399, quantity: 9, minStock: 2, supplier: 'Computer Wholesale Hub' },
  { name: 'Bose QuietComfort 45', sku: 'BOSEQC45', category: 'Audio', price: 329, quantity: 14, minStock: 4, supplier: 'Audio Masters Co.' },
  { name: 'GoPro HERO10', sku: 'GOPRO10', category: 'Cameras', price: 499, quantity: 11, minStock: 2, supplier: 'Camera Pro Distributors' },
  { name: 'Lenovo ThinkPad X1', sku: 'THINKX1', category: 'Computers', price: 1499, quantity: 10, minStock: 3, supplier: 'Premium Tech Supplies' },
  { name: 'Apple MacBook Air', sku: 'MBAIR', category: 'Computers', price: 999, quantity: 13, minStock: 3, supplier: 'TechWorld Inc.' },
  { name: 'Samsung Galaxy Buds2', sku: 'BUDS2', category: 'Audio', price: 149, quantity: 17, minStock: 4, supplier: 'Global Electronics Ltd.' },
  { name: 'Canon PowerShot G7X', sku: 'CANONG7X', category: 'Cameras', price: 749, quantity: 8, minStock: 2, supplier: 'Camera Pro Distributors' },
  { name: 'Sony Alpha a6400', sku: 'SONYA6400', category: 'Cameras', price: 899, quantity: 6, minStock: 2, supplier: 'Camera Pro Distributors' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    
    const insertedSuppliers = await Supplier.insertMany(suppliers);
    console.log('✓ Dummy suppliers inserted!');
    
    const supplierMap = {};
    insertedSuppliers.forEach(sup => {
      supplierMap[sup.name] = sup._id;
    });
    
    const productsWithSupplierIds = products.map(product => ({
      ...product,
      supplier: supplierMap[product.supplier] || undefined
    }));
    
    await Product.insertMany(productsWithSupplierIds);
    console.log('✓ Dummy products inserted!');
    
    console.log('\nSeeding completed successfully!');
    process.exit();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}

seed();
