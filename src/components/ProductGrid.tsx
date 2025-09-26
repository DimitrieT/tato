'use client';
import { useState } from 'react';
import styles from './ProductGrid.module.css';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  emoji: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Russet Potatoes',
    price: 3.99,
    description: 'Perfect for baking and frying',
    emoji: '🥔',
    category: 'Fresh',
  },
  {
    id: 2,
    name: 'Red Potatoes',
    price: 4.49,
    description: 'Great for boiling and roasting',
    emoji: '🥔',
    category: 'Fresh',
  },
  {
    id: 3,
    name: 'Sweet Potatoes',
    price: 5.99,
    description: 'Nutritious and delicious',
    emoji: '🍠',
    category: 'Fresh',
  },
  {
    id: 4,
    name: 'Potato Chips',
    price: 2.99,
    description: 'Crispy and seasoned',
    emoji: '🍟',
    category: 'Processed',
  },
  {
    id: 5,
    name: 'French Fries',
    price: 4.99,
    description: 'Golden and crispy',
    emoji: '🍟',
    category: 'Processed',
  },
  {
    id: 6,
    name: 'Mashed Potato Mix',
    price: 3.49,
    description: 'Instant and creamy',
    emoji: '🥔',
    category: 'Processed',
  },
];

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<number[]>([]);

  const categories = ['All', 'Fresh', 'Processed'];

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  return (
    <section className={styles.section} id="products">
      <div className={styles.container}>
        <h2 className={styles.title}>Our Premium Potato Selection</h2>

        <div className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${
                selectedCategory === category ? styles.active : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.productEmoji}>{product.emoji}</div>
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productDescription}>{product.description}</p>
              <div className={styles.productFooter}>
                <span className={styles.price}>
                  ${product.price.toFixed(2)}
                </span>
                <button
                  className={styles.addButton}
                  onClick={() => addToCart(product.id)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
