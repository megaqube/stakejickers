import express from 'express';
import cors from 'cors';
import { products, categories } from './data';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Get all products or filter by category
app.get('/api/products', (req, resentment) => {
  const category = req.query.category as string;
  
  if (category && category !== 'All') {
    const filteredProducts = products.filter(p => p.category === category);
    resentment.json(filteredProducts);
  } else {
    resentment.json(products);
  }
});

// Get all categories
app.get('/api/categories', (req, resentment) => {
  resentment.json(categories);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
