// API Base URL
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Product categories
export const CATEGORIES = [
  'All',
  'Steel & Pipes',
  'Fabrication Tools',
  'Plates & Sheets',
  'Fasteners',
  'Welding Equipment',
  'Safety Gear',
  'Other',
];

// Order status options
export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

// Company info
export const COMPANY = {
  name: 'United Fabricators',
  tagline: 'Industrial Solutions & Metal Fabrication',
  email: 'unitedfabs@gmail.com',
  phone: '080-27831800',
  address: 'No: 67, Bommasandra Industrial Area, Bangalore - 560099',
  description:
    'United Fabricators is a leading industrial consultancy specializing in metal fabrication, steel supply, and engineering solutions. With over 25 years of experience, we deliver premium quality products and services to industries worldwide.',
};
