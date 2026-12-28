import ProductCard from './components/ProductCard'
import type { Product } from './types/product'
import './App.css'

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Wireless Keyboard',
    price: 49.99,
    stock: 24,
  },
  {
    id: 2,
    name: 'Ergonomic Mouse',
    price: 29.5,
    stock: 4,
  },
  {
    id: 3,
    name: 'USB-C Hub',
    price: 39.0,
    stock: 0,
  },
]

const App = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Inventory UI</h1>
        <p>Day 11 — React + TypeScript Product Card</p>
      </header>

      <main className="app-main">
        <section className="product-grid" aria-label="Product inventory">
          {SAMPLE_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </main>
    </div>
  )
}

export default App
