import ProductList from './components/ProductList'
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
        <p>Day 11 — React + TypeScript Product List</p>
      </header>

      <main className="app-main">
        <ProductList products={SAMPLE_PRODUCTS} />
      </main>
    </div>
  )
}

export default App
