import mongoose from 'mongoose';

export const CATEGORIES = [
  'Beaded bags',
  'Gift boxes',
  'Bracelets',
  'Anklets',
  'Chains',
  'Beaded keychains',
];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: CATEGORIES, required: true },
    image: { type: String, required: true },
    stock: { type: Number, default: 10, min: 0 },
    rating: { type: Number, default: 5, min: 0, max: 5 },
    isNew: { type: Boolean, default: false },
    isBestseller: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
