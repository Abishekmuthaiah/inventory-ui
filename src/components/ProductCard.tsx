import type { Product } from '../types/product'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { name, price, stock } = product

  const stockLabel = stock === 0 ? 'Out of stock' : `${stock} in stock`
  const stockClass =
    stock === 0 ? 'out-of-stock' : stock <= 5 ? 'low-stock' : 'in-stock'

  return (
    <article className="product-card">
      <div className="product-card-header">
        <h2 className="product-name">{name}</h2>
        <span className={`stock-badge ${stockClass}`}>{stockLabel}</span>
      </div>

      <dl className="product-details">
        <div className="product-detail-row">
          <dt>Price</dt>
          <dd className="product-price">${price.toFixed(2)}</dd>
        </div>
        <div className="product-detail-row">
          <dt>Stock</dt>
          <dd className="product-stock">{stock} units</dd>
        </div>
      </dl>
    </article>
  )
}

export default ProductCard
