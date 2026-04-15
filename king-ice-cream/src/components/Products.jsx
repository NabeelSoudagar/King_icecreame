import React, { useEffect, useRef, useState } from 'react';
import './Products.css';

/* ─── Product Data ──────────────────────────────────── */
const products = [
  {
    id: 'rajbhog-cup',
    name: 'Rajbhog',
    tagline: 'The Royal Classic.',
    price: 40,
    originalPrice: 55,
    badge: 'Bestseller',
    badgeType: 'gold',
    rating: 4.9,
    reviews: 3210,
    tags: ['cups', 'premium', 'classic', 'kulfi'],
    description: 'Our signature Rajbhog kulfi — rich saffron-infused cream with dry fruit bits. A Belgaum favourite since day one.',
    shopifyVariantId: 'gid://shopify/ProductVariant/rajbhog-cup-001',
    accent: '#D9A066',
    image: '/rajbhog-kulfi.avif',
  },
  {
    id: 'alphonso-mango',
    name: 'Alphonso Mango',
    tagline: 'The King of Fruits. Royally Scooped.',
    price: 45,
    originalPrice: 60,
    badge: 'Seasonal',
    badgeType: 'mango',
    rating: 4.8,
    reviews: 2150,
    tags: ['fruit', 'cups', 'mango'],
    description: 'Made with 100% real Alphonso mango pulp — intensely flavourful, vibrantly golden, and purely indulgent.',
    shopifyVariantId: 'gid://shopify/ProductVariant/alphonso-mango-001',
    accent: '#f59e0b',
    image: '/mango-cup.avif',
  },
  {
    id: 'tender-coconut',
    name: 'Tender Coconut',
    tagline: 'Tropical. Creamy. Unique.',
    price: 45,
    originalPrice: 58,
    badge: 'Unique',
    badgeType: 'teal',
    rating: 4.7,
    reviews: 1874,
    tags: ['fruit', 'cups', 'unique'],
    description: 'Real tender coconut pieces suspended in coconut-cream ice cream — a refreshing tropical escape.',
    shopifyVariantId: 'gid://shopify/ProductVariant/tender-coconut-001',
    accent: '#5C8E9E',
    image: '/tender-coconut.jpg',
  },
  {
    id: 'chocolate-hazelnut',
    name: 'Chocolate Hazelnut',
    tagline: 'Rich. Dark. Irresistible.',
    price: 50,
    originalPrice: 65,
    badge: 'Premium',
    badgeType: 'dark',
    rating: 4.8,
    reviews: 1923,
    tags: ['chocolate', 'nuts', 'premium'],
    description: 'Velvety dark chocolate ice cream loaded with crunchy hazelnuts — the ultimate indulgence.',
    shopifyVariantId: 'gid://shopify/ProductVariant/chocolate-hazelnut-001',
    accent: '#92400e',
    image: '/premium1.avif',
  },
  {
    id: 'tiramisu-king',
    name: 'Tiramisu King',
    tagline: 'Italian Luxury. Belgaum Born.',
    price: 50,
    originalPrice: 70,
    badge: 'Signature',
    badgeType: 'gold',
    rating: 4.9,
    reviews: 1456,
    tags: ['cones', 'premium', 'signature'],
    description: 'Our signature cone — espresso-soaked mascarpone cream with cocoa dusting on a crispy wafer cone.',
    shopifyVariantId: 'gid://shopify/ProductVariant/tiramisu-king-001',
    accent: '#D9A066',
    image: '/cone1.avif',
  },
  {
    id: 'rabadi-kulfi',
    name: 'Rabadi Kulfi',
    tagline: 'Traditional. Authentic. Royal.',
    price: 40,
    originalPrice: 55,
    badge: 'Traditional',
    badgeType: 'pink',
    rating: 4.8,
    reviews: 2780,
    tags: ['kulfi', 'classic', 'premium'],
    description: 'Slow-cooked khoya (rabadi) kulfi with pistachios and saffron — pure, traditional Indian royalty on a stick.',
    shopifyVariantId: 'gid://shopify/ProductVariant/rabadi-kulfi-001',
    accent: '#f43f5e',
    image: '/kulfi2.avif',
  },
  {
    id: 'jackfruit',
    name: 'Jackfruit Delight',
    tagline: 'Bold. Sweet. Unforgettable.',
    price: 40,
    originalPrice: 52,
    badge: 'Unique',
    badgeType: 'mango',
    rating: 4.6,
    reviews: 987,
    tags: ['fruit', 'unique', 'cups'],
    description: 'A rare and bold flavour — real jackfruit (kathal) blended into our premium cream for a uniquely tropical experience.',
    shopifyVariantId: 'gid://shopify/ProductVariant/jackfruit-001',
    accent: '#84cc16',
    image: '/cup4.avif',
  },
  {
    id: 'spanish-delight',
    name: 'Spanish Delight',
    tagline: 'Exotic. Spiced. Memorable.',
    price: 50,
    originalPrice: 68,
    badge: 'New',
    badgeType: 'pink',
    rating: 4.7,
    reviews: 643,
    tags: ['cones', 'premium', 'signature', 'unique'],
    description: 'An exotic blend of cinnamon, vanilla, and caramel with a hint of Spanish spice — adventurous and creamy.',
    shopifyVariantId: 'gid://shopify/ProductVariant/spanish-delight-001',
    accent: '#ef4444',
    image: '/cone2.avif',
  },
];

const badgeStyles = {
  gold:        { background: 'linear-gradient(135deg, #E6C27A, #D9A066)', color: '#071529' },
  dark:        { background: 'rgba(59, 47, 47, 0.9)', color: '#E6C27A', border: '1px solid rgba(92,58,30,0.6)' },
  pink:        { background: 'rgba(190,10,60,0.85)', color: '#fff' },
  mango:       { background: 'linear-gradient(135deg, #d97706, #b45309)',  color: '#fff' },
  teal:        { background: 'linear-gradient(135deg, #0e7490, #0a5568)', color: '#fff' },
};

/* ─── SVG Product Icons ─────────────────────────────── */
const ProductIcon = ({ type, accent }) => {
  const svgs = {
    rajbhog: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="58" rx="28" ry="18" fill={accent} fillOpacity="0.15" />
        <path d="M28 56 Q50 30 72 56 L68 72 Q50 80 32 72 Z" fill={accent} fillOpacity="0.3" />
        <path d="M32 56 Q50 34 68 56" stroke={accent} strokeWidth="1.5" fill="none" strokeOpacity="0.8"/>
        <ellipse cx="50" cy="40" rx="18" ry="16" fill={accent} fillOpacity="0.6" />
        <ellipse cx="50" cy="38" rx="14" ry="12" fill={accent} fillOpacity="0.4" />
        {/* saffron dots */}
        <circle cx="44" cy="38" r="2" fill="#fff" fillOpacity="0.5" />
        <circle cx="52" cy="34" r="1.5" fill="#fff" fillOpacity="0.5" />
        <circle cx="58" cy="40" r="1.5" fill="#fff" fillOpacity="0.5" />
        {/* crown */}
        <path d="M42 22 L50 14 L58 22 M38 22 L50 16 L62 22" stroke="#E6C27A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    mango: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="62" rx="26" ry="16" fill={accent} fillOpacity="0.12" />
        <path d="M50 20 C25 25 22 55 38 68 C44 73 56 73 62 68 C78 55 75 25 50 20Z" fill={accent} fillOpacity="0.7" />
        <path d="M50 20 C35 28 33 50 42 62" stroke="#fff" strokeWidth="1" fill="none" strokeOpacity="0.3"/>
        <path d="M48 14 Q50 8 52 6 Q53 12 50 18" fill={accent} fillOpacity="0.5"/>
        {/* shine */}
        <ellipse cx="42" cy="38" rx="5" ry="8" fill="#fff" fillOpacity="0.15" transform="rotate(-20 42 38)"/>
      </svg>
    ),
    coconut: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="64" rx="24" ry="14" fill={accent} fillOpacity="0.1" />
        <circle cx="50" cy="50" r="26" fill={accent} fillOpacity="0.25" />
        <circle cx="50" cy="50" r="20" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
        {/* fibres */}
        <path d="M34 34 Q50 28 66 34" stroke={accent} strokeWidth="1.5" fill="none" strokeOpacity="0.7"/>
        <path d="M30 46 Q50 38 70 46" stroke={accent} strokeWidth="1" fill="none" strokeOpacity="0.5"/>
        <path d="M30 54 Q50 46 70 54" stroke={accent} strokeWidth="1" fill="none" strokeOpacity="0.4"/>
        {/* straw */}
        <rect x="48" y="14" width="4" height="28" rx="2" fill="#E6C27A" fillOpacity="0.8"/>
        <path d="M50 14 Q60 10 64 12" stroke="#E6C27A" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        {/* opening */}
        <ellipse cx="50" cy="42" rx="10" ry="6" fill={accent} fillOpacity="0.4" stroke={accent} strokeWidth="1"/>
      </svg>
    ),
    chocolate: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="65" rx="28" ry="16" fill={accent} fillOpacity="0.12" />
        {/* bar */}
        <rect x="22" y="28" width="56" height="44" rx="6" fill={accent} fillOpacity="0.5" />
        <rect x="22" y="28" width="56" height="44" rx="6" stroke={accent} strokeWidth="1.5" fill="none"/>
        {/* grid lines */}
        <line x1="40" y1="28" x2="40" y2="72" stroke="#000" strokeWidth="1" strokeOpacity="0.3"/>
        <line x1="60" y1="28" x2="60" y2="72" stroke="#000" strokeWidth="1" strokeOpacity="0.3"/>
        <line x1="22" y1="44" x2="78" y2="44" stroke="#000" strokeWidth="1" strokeOpacity="0.3"/>
        <line x1="22" y1="58" x2="78" y2="58" stroke="#000" strokeWidth="1" strokeOpacity="0.3"/>
        {/* hazelnut dots */}
        <circle cx="31" cy="36" r="3" fill="#fff" fillOpacity="0.2"/>
        <circle cx="50" cy="36" r="3" fill="#fff" fillOpacity="0.2"/>
        <circle cx="69" cy="36" r="3" fill="#fff" fillOpacity="0.2"/>
        <circle cx="31" cy="51" r="3" fill="#fff" fillOpacity="0.2"/>
        <circle cx="50" cy="51" r="3" fill="#fff" fillOpacity="0.2"/>
        <circle cx="69" cy="51" r="3" fill="#fff" fillOpacity="0.2"/>
        {/* shine */}
        <path d="M26 32 Q32 28 38 32" stroke="#fff" strokeWidth="1.5" fill="none" strokeOpacity="0.25" strokeLinecap="round"/>
      </svg>
    ),
    tiramisu: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="70" rx="20" ry="10" fill={accent} fillOpacity="0.1" />
        {/* cone */}
        <path d="M35 52 L50 82 L65 52 Z" fill={accent} fillOpacity="0.4" stroke={accent} strokeWidth="1.5"/>
        {/* waffle lines */}
        <line x1="35" y1="52" x2="50" y2="82" stroke="#000" strokeWidth="0.8" strokeOpacity="0.2"/>
        <line x1="42" y1="52" x2="52" y2="82" stroke="#000" strokeWidth="0.8" strokeOpacity="0.2"/>
        <line x1="38" y1="60" x2="62" y2="60" stroke="#000" strokeWidth="0.8" strokeOpacity="0.2"/>
        <line x1="36" y1="68" x2="64" y2="68" stroke="#000" strokeWidth="0.8" strokeOpacity="0.2"/>
        {/* scoop */}
        <ellipse cx="50" cy="44" rx="18" ry="14" fill={accent} fillOpacity="0.6" />
        <ellipse cx="50" cy="42" rx="14" ry="11" fill={accent} fillOpacity="0.4" />
        {/* cocoa dusting */}
        <ellipse cx="50" cy="36" rx="10" ry="6" fill="#3b1a00" fillOpacity="0.4"/>
        {/* coffee bean detail */}
        <ellipse cx="50" cy="36" rx="4" ry="3" fill={accent} fillOpacity="0.3"/>
      </svg>
    ),
    kulfi: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="72" rx="16" ry="8" fill={accent} fillOpacity="0.1" />
        {/* stick */}
        <rect x="47" y="58" width="6" height="28" rx="3" fill="#E6C27A" fillOpacity="0.7"/>
        {/* kulfi shape */}
        <path d="M30 20 Q30 58 50 62 Q70 58 70 20 Z" fill={accent} fillOpacity="0.5"/>
        <path d="M30 20 Q30 58 50 62 Q70 58 70 20 Z" stroke={accent} strokeWidth="1.5" fill="none"/>
        {/* texture lines */}
        <path d="M35 28 Q50 25 65 28" stroke="#fff" strokeWidth="0.8" fill="none" strokeOpacity="0.2"/>
        <path d="M33 38 Q50 34 67 38" stroke="#fff" strokeWidth="0.8" fill="none" strokeOpacity="0.2"/>
        <path d="M32 48 Q50 44 68 48" stroke="#fff" strokeWidth="0.8" fill="none" strokeOpacity="0.2"/>
        {/* pistachio dots */}
        <circle cx="43" cy="32" r="2.5" fill="#65a30d" fillOpacity="0.6"/>
        <circle cx="57" cy="36" r="2" fill="#65a30d" fillOpacity="0.6"/>
        <circle cx="50" cy="26" r="2" fill="#65a30d" fillOpacity="0.5"/>
      </svg>
    ),
    jackfruit: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="66" rx="26" ry="14" fill={accent} fillOpacity="0.1" />
        {/* fruit body */}
        <ellipse cx="50" cy="48" rx="24" ry="28" fill={accent} fillOpacity="0.3"/>
        <ellipse cx="50" cy="48" rx="24" ry="28" stroke={accent} strokeWidth="1.5" fill="none"/>
        {/* bumps pattern */}
        {[...Array(15)].map((_, i) => (
          <circle key={i}
            cx={32 + (i%5)*9}
            cy={28 + Math.floor(i/5)*13}
            r="3.5"
            fill={accent}
            fillOpacity="0.3"
            stroke={accent}
            strokeWidth="0.8"
          />
        ))}
        {/* stem */}
        <rect x="47" y="14" width="6" height="12" rx="3" fill={accent} fillOpacity="0.6"/>
        <path d="M53 16 Q62 12 66 16" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
    ),
    spanish: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="70" rx="20" ry="10" fill={accent} fillOpacity="0.1" />
        {/* cone */}
        <path d="M35 52 L50 82 L65 52 Z" fill="#8B5E3C" fillOpacity="0.6" stroke="#8B5E3C" strokeWidth="1.5"/>
        {/* scoop 1 */}
        <ellipse cx="50" cy="44" rx="18" ry="14" fill={accent} fillOpacity="0.55" />
        {/* scoop 2 */}
        <ellipse cx="50" cy="32" rx="14" ry="11" fill={accent} fillOpacity="0.4" />
        {/* cinnamon swirl */}
        <path d="M42 32 Q50 26 58 32 Q54 38 50 36 Q46 34 44 30" stroke="#fff" strokeWidth="1" fill="none" strokeOpacity="0.3" strokeLinecap="round"/>
        {/* rose petal accent */}
        <path d="M50 20 Q54 14 58 18 Q54 22 50 20Z" fill="#f43f5e" fillOpacity="0.7"/>
        <path d="M50 20 Q46 14 42 18 Q46 22 50 20Z" fill="#f43f5e" fillOpacity="0.5"/>
      </svg>
    ),
  };
  return svgs[type] || svgs.rajbhog;
};

/* ─── Shopify Integration ───────────────────────────── */
const addToShopifyCart = (product) => {
  console.log(`[Shopify] Adding to cart: ${product.name} — ${product.shopifyVariantId}`);
  return true;
};

/* ─── Product Card ──────────────────────────────────── */
const ProductCard = ({ product, index }) => {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAddToCart = () => {
    addToShopifyCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div
      className={`product-card reveal reveal-delay-${index + 1}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badge */}
      <div className="product-badge" style={badgeStyles[product.badgeType]}>
        {product.badge}
      </div>

      {/* Discount */}
      <div className="product-discount">–{discount}%</div>

      {/* Real Product Photography */}
      <div className="product-visual">
        <img
          src={product.image}
          alt={product.name}
          className={`product-photo ${hovered ? 'product-photo--hovered' : ''}`}
        />
        {/* Bottom gradient for badge readability */}
        <div className="product-photo-fade" />
        {/* Subtle accent glow at top */}
        <div className="product-glow" style={{ background: `radial-gradient(ellipse at 50% 0%, ${product.accent}30, transparent 70%)` }} />
      </div>

      {/* Info */}
      <div className="product-info">
        <div className="product-tags">
          {product.tags.slice(0, 2).map(tag => (
            <span key={tag} className="product-tag">{tag}</span>
          ))}
        </div>

        <h3 className="display-title product-name">{product.name}</h3>
        <p className="product-tagline">{product.tagline}</p>
        <p className="product-desc">{product.description}</p>

        {/* Rating */}
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < Math.floor(product.rating) ? 'star--filled' : ''}`}>★</span>
            ))}
          </div>
          <span className="rating-value">{product.rating}</span>
          <span className="rating-count">({product.reviews.toLocaleString()} reviews)</span>
        </div>

        {/* Pricing */}
        <div className="product-pricing">
          <span className="product-price">₹{product.price}</span>
          <span className="product-original">₹{product.originalPrice}</span>
        </div>

        {/* Add to Cart */}
        <button
          className={`product-cta btn-primary ${added ? 'product-cta--added' : ''}`}
          onClick={handleAddToCart}
        >
          {added ? '✓ Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

/* ─── Products Section ──────────────────────────────── */
const Products = () => {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState('all');

  const filters = ['all', 'cups', 'cones', 'kulfi', 'premium', 'unique'];

  const filtered = filter === 'all'
    ? products
    : products.filter(p => p.tags.includes(filter));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [filter]);

  return (
    <section id="products" className="section products" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="products__header reveal">
          <p className="section-label">Our Collection</p>
          <div className="gold-divider" style={{ margin: '20px auto' }} />
          <h2 className="display-title products__heading">
            Discover Our <span className="text-gold">Flavours</span>
          </h2>
          <p className="products__subheading">
            Made in Belgaum with real fruits, nuts &amp; pure cream. Order via Swiggy, Zomato, or visit us in Tilakwadi.
          </p>
        </div>

        {/* Filters */}
        <div className="filter-bar reveal reveal-delay-1">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'filter-btn--active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All Flavours' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products__grid">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* CTA Banner */}
        <div className="products__cta-banner reveal glass-card">
          <div className="cta-banner-content">
            <div className="cta-banner-icon">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                <circle cx="24" cy="24" r="22" stroke="#E6C27A" strokeWidth="1.5" strokeOpacity="0.3"/>
                <path d="M14 24 Q24 10 34 24 Q24 34 14 24Z" fill="#E6C27A" fillOpacity="0.3"/>
                <circle cx="24" cy="24" r="6" fill="#E6C27A" fillOpacity="0.6"/>
                <path d="M24 12 L24 8 M24 40 L24 36 M12 24 L8 24 M40 24 L36 24" stroke="#E6C27A" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <h3 className="display-title">Order Online — Delivered to You</h3>
              <p>Available on Swiggy &amp; Zomato in Belgaum (Tilakwadi). Party packs &amp; cakes available too!</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="https://www.swiggy.com" target="_blank" rel="noreferrer" className="btn-primary">
              Order on Swiggy →
            </a>
            <a href="https://www.zomato.com" target="_blank" rel="noreferrer" className="btn-outline">
              Order on Zomato
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
