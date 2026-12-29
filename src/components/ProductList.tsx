import ProductCard from './ProductCard'
import type { Product } from '../types/product'
import './ProductList.css'

interface ProductListProps {
  products: Product[]
}

const ProductList = ({ products }: ProductListProps) => {
  if (products.length === 0) {
    return (
      <section className="product-list-empty" aria-label="Product inventory">
        <p>No products found</p>
      </section>
    )
  }

  return (
    <section className="product-grid" aria-label="Product inventory">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  )
}

export default ProductList
