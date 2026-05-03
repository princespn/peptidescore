const User = require('../models/User');
const Product = require('../models/Product');
const Vendor = require('../models/Vendor');
const ProductTest = require('../models/ProductTest');

// Sample product data
const sampleProducts = [
  {
    name: "Tirzepatide",
    rating: 4.2,
    avg: 6.4,
    min: 0.0,
    max: 10.0,
    count: 187,
    oldest: new Date('2024-12-17'),
    latest: new Date('2025-07-09')
  },
  {
    name: "Semaglutide", 
    rating: 4.5,
    avg: 6.8,
    min: 0.0,
    max: 10.0,
    count: 209,
    oldest: new Date('2024-12-15'),
    latest: new Date('2025-07-09')
  },
  {
    name: "Retatrutide",
    rating: 4.1,
    avg: 6.3,
    min: 0.0,
    max: 10.0,
    count: 239,
    oldest: new Date('2024-12-20'),
    latest: new Date('2025-07-09')
  },
  {
    name: "BPC-157",
    rating: 3.8,
    avg: 5.7,
    min: 0.0,
    max: 10.0,
    count: 207,
    oldest: new Date('2024-12-18'),
    latest: new Date('2025-07-10')
  },
  {
    name: "Survodutide",
    rating: 4.7,
    avg: 7.7,
    min: 6.7,
    max: 8.8,
    count: 2,
    oldest: new Date('2025-04-25'),
    latest: new Date('2025-05-06')
  },
  {
    name: "Mazdutide",
    rating: 4.0,
    avg: 6.1,
    min: 5.7,
    max: 6.5,
    count: 3,
    oldest: new Date('2025-04-30'),
    latest: new Date('2025-05-06')
  }
];

// Sample vendor data
const sampleVendors = [
  {
    name: "Polaris Peptides",
    rating: 4.5,
    avg: 7.5,
    min: 3.9,
    max: 10.0,
    count: 57,
    from: new Date('2024-12-17'),
    latest: new Date('2025-05-07')
  },
  {
    name: "NextechLabs",
    rating: 4.2,
    avg: 7.0,
    min: 3.9,
    max: 9.9,
    count: 28,
    from: new Date('2025-01-14'),
    latest: new Date('2025-03-20')
  },
  {
    name: "Skye Peptides",
    rating: 4.0,
    avg: 7.2,
    min: 3.0,
    max: 9.5,
    count: 60,
    from: new Date('2024-12-17'),
    latest: new Date('2025-05-21')
  },
  {
    name: "Peptide Sciences",
    rating: 3.8,
    avg: 6.8,
    min: 2.0,
    max: 10.0,
    count: 99,
    from: new Date('2024-12-17'),
    latest: new Date('2025-07-03')
  },
  {
    name: "Amino Amigos",
    rating: 3.5,
    avg: 6.2,
    min: 2.5,
    max: 9.0,
    count: 45,
    from: new Date('2025-01-10'),
    latest: new Date('2025-06-15')
  }
];

// Sample product test data
const sampleProductTests = [
  // Tirzepatide tests from multiple vendors
  {
    testDate: new Date('2025-07-16'),
    receivedDate: new Date('2025-04-18'),
    vendorName: "Tirzepatide",
    productName: "Peptide Sciences",
    identifier: "PS-T5-3",
    totalSamples: 13,
    purityScore: 1.4,
    quantity: 2.6,
    certificate: "View",
    testScore: 8.5,
    label: "10mg",
    tested: "11.180mg",
    difference: "+22.38%",
    purity: "99.38%",
    batchId: "2 Jun 2025",
    container: "No Label / Silver Crimp / Yellow Cap",
    testedAt: "Lab E",
    sentBy: "Public"
  },
  {
    testDate: new Date('2025-07-10'),
    receivedDate: new Date('2025-04-15'),
    vendorName: "Tirzepatide",
    productName: "Amino Amigos",
    identifier: "AA-T5-2",
    totalSamples: 15,
    purityScore: 2.1,
    quantity: 3.2,
    certificate: "View",
    testScore: 7.2,
    label: "10mg",
    tested: "10.580mg",
    difference: "+5.8%",
    purity: "97.2%",
    batchId: "1 Jun 2025",
    container: "White Label / Silver Crimp / Blue Cap",
    testedAt: "Lab A",
    sentBy: "Public"
  },
  {
    testDate: new Date('2025-07-05'),
    receivedDate: new Date('2025-04-10'),
    vendorName: "Tirzepatide",
    productName: "Skye Peptides",
    identifier: "SP-T5-1",
    totalSamples: 12,
    purityScore: 3.8,
    quantity: 2.9,
    certificate: "View",
    testScore: 9.1,
    label: "10mg",
    tested: "10.920mg",
    difference: "+9.2%",
    purity: "98.5%",
    batchId: "28 May 2025",
    container: "Clear Label / Gold Crimp / Red Cap",
    testedAt: "Lab B",
    sentBy: "Finnrick"
  },
  // BPC-157 tests from multiple vendors
  {
    testDate: new Date('2025-07-08'),
    receivedDate: new Date('2025-04-08'),
    vendorName: "BPC-157",
    productName: "Amino Amigos",
    identifier: "AA-B1-5",
    totalSamples: 13,
    purityScore: 1.4,
    quantity: 2.6,
    certificate: "View",
    testScore: 8.8,
    label: "15mg",
    tested: "14.180mg",
    difference: "-5.47%",
    purity: "99.38%",
    batchId: "2 Jun 2025",
    container: "No Label / Silver Crimp / Yellow Cap",
    testedAt: "Lab E",
    sentBy: "Finnrick"
  },
  {
    testDate: new Date('2025-07-12'),
    receivedDate: new Date('2025-04-12'),
    vendorName: "BPC-157",
    productName: "Astro Peptides",
    identifier: "AP-B1-3",
    totalSamples: 18,
    purityScore: 2.1,
    quantity: 3.1,
    certificate: "View",
    testScore: 7.5,
    label: "15mg",
    tested: "13.950mg",
    difference: "-7.0%",
    purity: "96.8%",
    batchId: "5 Jun 2025",
    container: "Blue Label / Silver Crimp / Green Cap",
    testedAt: "Lab C",
    sentBy: "Public"
  },
  {
    testDate: new Date('2025-07-03'),
    receivedDate: new Date('2025-04-03'),
    vendorName: "BPC-157",
    productName: "Planet Peptide",
    identifier: "PP-B1-7",
    totalSamples: 14,
    purityScore: 1.8,
    quantity: 2.8,
    certificate: "View",
    testScore: 6.9,
    label: "15mg",
    tested: "14.820mg",
    difference: "-1.2%",
    purity: "94.2%",
    batchId: "30 May 2025",
    container: "Green Label / Gold Crimp / White Cap",
    testedAt: "Lab D",
    sentBy: "Public"
  },
  // Mazdutide tests from multiple vendors
  {
    testDate: new Date('2025-07-14'),
    receivedDate: new Date('2025-04-20'),
    vendorName: "Mazdutide",
    productName: "Peptide Sciences",
    identifier: "PS-M2-1",
    totalSamples: 10,
    purityScore: 2.5,
    quantity: 3.4,
    certificate: "View",
    testScore: 7.8,
    label: "20mg",
    tested: "19.420mg",
    difference: "-2.9%",
    purity: "97.1%",
    batchId: "10 Jun 2025",
    container: "White Label / Silver Crimp / Black Cap",
    testedAt: "Lab A",
    sentBy: "Public"
  },
  {
    testDate: new Date('2025-07-09'),
    receivedDate: new Date('2025-04-14'),
    vendorName: "Mazdutide",
    productName: "Royal Peptides",
    identifier: "RP-M2-4",
    totalSamples: 16,
    purityScore: 3.2,
    quantity: 2.7,
    certificate: "View",
    testScore: 6.5,
    label: "20mg",
    tested: "18.960mg",
    difference: "-5.2%",
    purity: "93.8%",
    batchId: "7 Jun 2025",
    container: "Red Label / Gold Crimp / Silver Cap",
    testedAt: "Lab B",
    sentBy: "Finnrick"
  },
  // Survodutide tests from multiple vendors  
  {
    testDate: new Date('2025-07-11'),
    receivedDate: new Date('2025-04-16'),
    vendorName: "Survodutide",
    productName: "Amino Amigos",
    identifier: "AA-S3-2",
    totalSamples: 11,
    purityScore: 1.7,
    quantity: 3.0,
    certificate: "View",
    testScore: 8.2,
    label: "25mg",
    tested: "24.650mg",
    difference: "-1.4%",
    purity: "98.6%",
    batchId: "8 Jun 2025",
    container: "Yellow Label / Silver Crimp / Purple Cap",
    testedAt: "Lab C",
    sentBy: "Public"
  },
  {
    testDate: new Date('2025-07-07'),
    receivedDate: new Date('2025-04-11'),
    vendorName: "Survodutide",
    productName: "Nuscience Peptides",
    identifier: "NP-S3-5",
    totalSamples: 9,
    purityScore: 2.9,
    quantity: 2.5,
    certificate: "View",
    testScore: 7.1,
    label: "25mg",
    tested: "23.875mg",
    difference: "-4.5%",
    purity: "95.5%",
    batchId: "4 Jun 2025",
    container: "Orange Label / Gold Crimp / Blue Cap",
    testedAt: "Lab D",
    sentBy: "Public"
  },
  // PC-150 tests from multiple vendors
  {
    testDate: new Date('2025-07-13'),
    receivedDate: new Date('2025-04-19'),
    vendorName: "PC-150",
    productName: "Peptide Crafters",
    identifier: "PC-P4-3",
    totalSamples: 17,
    purityScore: 1.9,
    quantity: 3.3,
    certificate: "View",
    testScore: 8.9,
    label: "30mg",
    tested: "29.710mg",
    difference: "-1.0%",
    purity: "99.0%",
    batchId: "12 Jun 2025",
    container: "Purple Label / Silver Crimp / Orange Cap",
    testedAt: "Lab E",
    sentBy: "Finnrick"
  },
  {
    testDate: new Date('2025-07-01'),
    receivedDate: new Date('2025-04-05'),
    vendorName: "PC-150",
    productName: "Platinum Cryo",
    identifier: "PLC-P4-6",
    totalSamples: 12,
    purityScore: 2.6,
    quantity: 2.9,
    certificate: "View",
    testScore: 7.4,
    label: "30mg",
    tested: "28.920mg",
    difference: "-3.6%",
    purity: "96.4%",
    batchId: "25 May 2025",
    container: "Gray Label / Gold Crimp / Pink Cap",
    testedAt: "Lab A",
    sentBy: "Public"
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');
    
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Vendor.deleteMany({});
    await ProductTest.deleteMany({});
    
    // Create admin user
    const adminUser = await User.create({
      email: process.env.ADMIN_EMAIL || 'admin@finnrick.com',
      password: process.env.ADMIN_PASSWORD || 'admin123456',
      role: 'admin',
      provider: 'local'
    });
    
    console.log('Admin user created:', adminUser.email);
    
    // Create sample products
    const productPromises = sampleProducts.map(product => Product.create(product));
    await Promise.all(productPromises);
    console.log(`Seeded ${sampleProducts.length} products`);
    
    // Create sample vendors
    const vendorPromises = sampleVendors.map(vendor => Vendor.create(vendor));
    await Promise.all(vendorPromises);
    console.log(`Seeded ${sampleVendors.length} vendors`);
    
    // Create sample product tests
    const testPromises = sampleProductTests.map(test => ProductTest.create(test));
    await Promise.all(testPromises);
    console.log(`Seeded ${sampleProductTests.length} product tests`);
    
    console.log('Database seeding completed successfully!');
    
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
};

module.exports = seedDatabase;
