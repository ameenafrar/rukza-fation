import { useMemo, useState } from 'react'
import './App.css'
import { products, type Product } from './data/products'

type CartLine = {
  product: Product
  quantity: number
}

function formatPrice(value: number): string {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

function App() {
  const [cart, setCart] = useState<Record<string, CartLine>>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current[product.id]
      return {
        ...current,
        [product.id]: {
          product,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      }
    })
    setToast(`${product.name} added to bag`)
    window.clearTimeout((addToCart as { _t?: number })._t)
    ;(addToCart as { _t?: number })._t = window.setTimeout(() => setToast(null), 1800)
  }

  const removeFromCart = (productId: string) => {
    setCart((current) => {
      const next = { ...current }
      delete next[productId]
      return next
    })
  }

  const lines = Object.values(cart)
  const itemCount = useMemo(
    () => lines.reduce((total, line) => total + line.quantity, 0),
    [lines],
  )
  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + line.quantity * line.product.price, 0),
    [lines],
  )

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">RUKZA</span>
          <span className="brand-tag">Fation Atelier</span>
        </div>
        <nav className="nav">
          <a href="#collection">Collection</a>
          <a href="#atelier">Atelier</a>
          <a href="#journal">Journal</a>
        </nav>
        <button
          type="button"
          className="cart-button"
          onClick={() => setCartOpen((open) => !open)}
          aria-label={`Open bag, ${itemCount} items`}
        >
          Bag
          <span className="cart-count" data-testid="cart-count">
            {itemCount}
          </span>
        </button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Autumn / Winter 2026</p>
          <h1>Quiet luxury, considered fabrics.</h1>
          <p className="hero-sub">
            A curated capsule of tailored essentials made from natural fibers and
            finished by hand in small runs.
          </p>
          <a className="hero-cta" href="#collection">
            Shop the collection
          </a>
        </div>
        <div className="hero-visual" aria-hidden="true" />
      </section>

      <main id="collection" className="collection">
        <div className="collection-head">
          <h2>The Collection</h2>
          <p>{products.length} pieces · limited availability</p>
        </div>
        <div className="grid">
          {products.map((product) => (
            <article key={product.id} className="card">
              <div className="card-image" style={{ background: product.accent }} />
              <div className="card-body">
                <p className="card-category">{product.category}</p>
                <h3 className="card-name">{product.name}</h3>
                <p className="card-colors">{product.colors.join(' · ')}</p>
                <div className="card-footer">
                  <span className="card-price">{formatPrice(product.price)}</span>
                  <button
                    type="button"
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    Add to bag
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="footer">
        <span>© 2026 Rukza Fation</span>
        <span>Handmade · Ethically sourced</span>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}

      <aside className={`cart-panel ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen}>
        <div className="cart-header">
          <h2>Your Bag</h2>
          <button type="button" className="cart-close" onClick={() => setCartOpen(false)}>
            Close
          </button>
        </div>
        {lines.length === 0 ? (
          <p className="cart-empty">Your bag is empty.</p>
        ) : (
          <>
            <ul className="cart-lines">
              {lines.map((line) => (
                <li key={line.product.id} className="cart-line">
                  <div
                    className="cart-line-image"
                    style={{ background: line.product.accent }}
                    aria-hidden="true"
                  />
                  <div className="cart-line-info">
                    <p className="cart-line-name">{line.product.name}</p>
                    <p className="cart-line-meta">
                      Qty {line.quantity} · {formatPrice(line.product.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="cart-line-remove"
                    onClick={() => removeFromCart(line.product.id)}
                    aria-label={`Remove ${line.product.name}`}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-summary">
              <span>Subtotal</span>
              <span data-testid="cart-subtotal">{formatPrice(subtotal)}</span>
            </div>
            <button type="button" className="checkout-button">
              Checkout
            </button>
          </>
        )}
      </aside>
      {cartOpen && <div className="scrim" onClick={() => setCartOpen(false)} />}
    </div>
  )
}

export default App
