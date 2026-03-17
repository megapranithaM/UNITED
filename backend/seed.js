const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

/**
 * Seed script: Creates demo admin/user accounts and sample products
 * Run with: node seed.js
 */
const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing users and products');

    // Create Admin account
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@uf.com',
      password: 'admin123',
      role: 'admin',
      phone: '+91 98765 43210',
      address: 'United Fabricators HQ, Industrial Area, Mumbai',
    });
    console.log(`👤 Admin created: ${admin.email}`);

    // Create Demo User account
    const user = await User.create({
      name: 'Demo User',
      email: 'user@uf.com',
      password: 'user123',
      role: 'user',
      phone: '+91 91234 56789',
      address: '42 Steel Road, Pune',
    });
    console.log(`👤 User created: ${user.email}`);

    // Sample Products
    const products = [
      {
        name: 'Industrial Steel Pipes',
        description:
          'High-grade carbon steel pipes designed for heavy-duty industrial applications. Resistant to corrosion and high pressure. Available in various diameters from 1 inch to 12 inches. Ideal for plumbing, construction, and oil & gas industries.',
        price: 2500,
        category: 'Steel & Pipes',
        stock: 150,
        featured: true,
        image: '/uploads/default-product.png',
      },
      {
        name: 'Metal Fabrication Tool Kit',
        description:
          'Professional-grade 45-piece metal fabrication toolkit including plasma cutters, grinders, clamps, and measuring instruments. Built for precision metalwork and industrial fabrication projects.',
        price: 18500,
        category: 'Fabrication Tools',
        stock: 35,
        featured: true,
        image: '/uploads/default-product.png',
      },
      {
        name: 'Stainless Steel Plates (SS304)',
        description:
          'Premium SS304 stainless steel plates, 2mm to 10mm thickness. Excellent corrosion resistance and durability. Suitable for food processing equipment, chemical plants, and architectural applications.',
        price: 4500,
        category: 'Plates & Sheets',
        stock: 200,
        featured: true,
        image: '/uploads/default-product.png',
      },
      {
        name: 'Industrial Hex Bolts Set',
        description:
          'Heavy-duty galvanized hex bolts in assorted sizes (M6 to M24). Grade 8.8 high-tensile strength. Set includes 500 pieces with matching nuts and washers. Perfect for structural connections.',
        price: 3200,
        category: 'Fasteners',
        stock: 500,
        featured: false,
        image: '/uploads/default-product.png',
      },
      {
        name: 'MIG Welding Machine 400A',
        description:
          'Industrial-grade MIG welding machine with 400A output. Features digital display, auto wire feed, and thermal overload protection. Suitable for mild steel, stainless steel, and aluminum welding.',
        price: 45000,
        category: 'Welding Equipment',
        stock: 20,
        featured: true,
        image: '/uploads/default-product.png',
      },
      {
        name: 'Carbon Steel Round Bar',
        description:
          'EN8 carbon steel round bars, diameter range 10mm to 150mm. Precision-machined surface finish. Used in manufacturing shafts, gears, axles, and general engineering components.',
        price: 1800,
        category: 'Steel & Pipes',
        stock: 300,
        featured: false,
        image: '/uploads/default-product.png',
      },
      {
        name: 'TIG Welding Torch Kit',
        description:
          'Complete TIG welding torch kit with gas lens, collets, back caps, and ceramic cups. Compatible with most TIG welding machines. Includes carrying case and consumables for 100+ hours of welding.',
        price: 8500,
        category: 'Welding Equipment',
        stock: 45,
        featured: false,
        image: '/uploads/default-product.png',
      },
      {
        name: 'Industrial Safety Helmet Pack',
        description:
          'ISI-certified industrial safety helmets, pack of 10. Features adjustable headband, ventilation slots, and chin strap. Impact-resistant ABS shell. Available in yellow, white, and blue.',
        price: 2800,
        category: 'Safety Gear',
        stock: 100,
        featured: false,
        image: '/uploads/default-product.png',
      },
      {
        name: 'Galvanized Steel Sheets',
        description:
          'Hot-dip galvanized steel sheets, 0.5mm to 3mm thickness. Zinc-coated for superior rust protection. Commonly used in roofing, ductwork, automotive panels, and general sheet metal work.',
        price: 3800,
        category: 'Plates & Sheets',
        stock: 175,
        featured: true,
        image: '/uploads/default-product.png',
      },
      {
        name: 'Angle Grinder Professional',
        description:
          '7-inch heavy-duty angle grinder with 2200W motor. Variable speed control (3000-8500 RPM). Includes cutting disc, grinding disc, and side handle. Ideal for cutting, grinding, and polishing metal.',
        price: 6500,
        category: 'Fabrication Tools',
        stock: 60,
        featured: false,
        image: '/uploads/default-product.png',
      },
    ];

    await Product.insertMany(products);
    console.log(`📦 ${products.length} sample products created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('─────────────────────────────────');
    console.log('Admin: admin@uf.com / admin123');
    console.log('User:  user@uf.com  / user123');
    console.log('─────────────────────────────────\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
