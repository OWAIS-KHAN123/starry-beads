import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Product, { CATEGORIES } from './models/Product.js';

const img = (seed) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/600/600`;

const products = [
  // Beaded bags
  { name: 'Pink Pearl Beaded Bag', description: 'Hand-stitched pearl beads, perfect for parties.', price: 2499, category: 'Beaded bags', image: img('pinkpearlbag'), stock: 12, isBestseller: true },
  { name: 'Strawberry Cream Bag', description: 'Cute strawberry-themed beaded handbag.', price: 2199, category: 'Beaded bags', image: img('strawberrybag'), stock: 8, isNew: true },
  { name: 'Heart Charm Bag', description: 'Pastel pink with heart charm strap.', price: 2799, category: 'Beaded bags', image: img('heartcharmbag'), stock: 6 },
  { name: 'Butterfly Sparkle Bag', description: 'Iridescent butterfly beads.', price: 2599, category: 'Beaded bags', image: img('butterflybag'), stock: 5, isNew: true },

  // Gift boxes
  { name: 'Lil Pink Gift Box', description: 'Curated mini box of bracelets + keychain.', price: 1499, category: 'Gift boxes', image: img('pinkgiftbox'), stock: 20, isBestseller: true },
  { name: 'Best Friend Box', description: 'Two matching bracelets in a cute box.', price: 1799, category: 'Gift boxes', image: img('bffbox'), stock: 15, isNew: true },
  { name: 'Birthday Surprise Box', description: 'Custom surprise mix of beaded goodies.', price: 2499, category: 'Gift boxes', image: img('birthdaybox'), stock: 10 },
  { name: 'Just-For-You Box', description: 'Personalized name keychain + anklet.', price: 1999, category: 'Gift boxes', image: img('justforyou'), stock: 12 },

  // Bracelets
  { name: 'Daisy Dream Bracelet', description: 'Daisy charm bracelet with pastel beads.', price: 599, category: 'Bracelets', image: img('daisybracelet'), stock: 30, isBestseller: true },
  { name: 'Pearl & Pink Bracelet', description: 'Classic pearl + pink bead combo.', price: 499, category: 'Bracelets', image: img('pearlpinkbracelet'), stock: 40 },
  { name: 'Name It Bracelet', description: 'Customizable letter bead bracelet.', price: 699, category: 'Bracelets', image: img('namebracelet'), stock: 25, isNew: true },
  { name: 'Cherry Pop Bracelet', description: 'Cherry charm with red & pink beads.', price: 549, category: 'Bracelets', image: img('cherrybracelet'), stock: 18 },

  // Anklets
  { name: 'Beachy Pink Anklet', description: 'Lightweight summery anklet.', price: 499, category: 'Anklets', image: img('beachanklet'), stock: 22, isNew: true },
  { name: 'Star Charm Anklet', description: 'Twinkly star charms on pink beads.', price: 549, category: 'Anklets', image: img('staranklet'), stock: 19 },
  { name: 'Butterfly Anklet', description: 'Pastel butterfly anklet.', price: 599, category: 'Anklets', image: img('butterflyanklet'), stock: 15 },
  { name: 'Pearl Drop Anklet', description: 'Delicate pearl drop anklet.', price: 649, category: 'Anklets', image: img('pearlanklet'), stock: 12, isBestseller: true },

  // Chains
  { name: 'Heart Lock Chain', description: 'Heart pendant on a dainty chain.', price: 899, category: 'Chains', image: img('heartchain'), stock: 16 },
  { name: 'Pink Beaded Choker', description: 'Trendy beaded choker chain.', price: 799, category: 'Chains', image: img('pinkchoker'), stock: 14, isNew: true },
  { name: 'Initial Charm Chain', description: 'Pick your initial pendant chain.', price: 999, category: 'Chains', image: img('initialchain'), stock: 11 },
  { name: 'Butterfly Pendant Chain', description: 'Butterfly pendant with pearl chain.', price: 1099, category: 'Chains', image: img('butterflychain'), stock: 9, isBestseller: true },

  // Beaded keychains
  { name: 'Strawberry Keychain', description: 'Strawberry beaded keychain.', price: 349, category: 'Beaded keychains', image: img('strawberrykey'), stock: 50, isBestseller: true },
  { name: 'Name Keychain', description: 'Personalized name beaded keychain.', price: 399, category: 'Beaded keychains', image: img('namekey'), stock: 40, isNew: true },
  { name: 'Cherry Keychain', description: 'Cute cherry charm keychain.', price: 299, category: 'Beaded keychains', image: img('cherrykey'), stock: 45 },
  { name: 'Heart Keychain', description: 'Pink heart beaded keychain.', price: 329, category: 'Beaded keychains', image: img('heartkey'), stock: 38 },
];

const run = async () => {
  await connectDB();
  console.log('Seeding categories:', CATEGORIES.join(', '));
  await Product.deleteMany({});
  const created = await Product.insertMany(products);
  console.log(`Inserted ${created.length} products.`);
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
