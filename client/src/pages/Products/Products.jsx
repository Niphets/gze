import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import styles from './Products.module.css';

const catalog = [
  { id:1,  name:'Basmati Rice',          cat:'Agro',       sub:'Grains',         tags:['APEDA','FSSAI','Export Grade'],    unit:'Metric Ton' },
  { id:2,  name:'Turmeric Powder',        cat:'Agro',       sub:'Spices',         tags:['Organic','APEDA','ISO 22000'],     unit:'KG' },
  { id:3,  name:'Red Chilli (Dried)',     cat:'Agro',       sub:'Spices',         tags:['Export Grade','Fumigated'],        unit:'Metric Ton' },
  { id:4,  name:'Cashew Nuts W320',       cat:'Agro',       sub:'Nuts',           tags:['APEDA','Premium Grade'],           unit:'Metric Ton' },
  { id:5,  name:'Groundnut Oil',          cat:'Agro',       sub:'Oils',           tags:['FSSAI','Cold Pressed'],            unit:'Litre' },
  { id:6,  name:'White Sesame Seeds',     cat:'Agro',       sub:'Seeds',          tags:['Natural','Hulled','Export'],       unit:'Metric Ton' },
  { id:7,  name:'Coriander Powder',       cat:'Agro',       sub:'Spices',         tags:['FSSAI','Organic Option'],          unit:'KG' },
  { id:8,  name:'Coconut Oil (Virgin)',   cat:'Agro',       sub:'Oils',           tags:['Organic','FSSAI','Cold Pressed'],  unit:'Litre' },
  { id:9,  name:'Steel Pipes & Tubes',    cat:'Industrial', sub:'Steel',          tags:['IS Certified','Multiple Grades'],  unit:'Metric Ton' },
  { id:10, name:'OPC Cement 53 Grade',    cat:'Industrial', sub:'Construction',   tags:['ISI Mark','BIS Certified'],        unit:'Bags (50kg)' },
  { id:11, name:'MS Bars & Rods',         cat:'Industrial', sub:'Steel',          tags:['SAIL/TATA','IS:1786'],             unit:'Metric Ton' },
  { id:12, name:'Galvanized Wire Mesh',   cat:'Industrial', sub:'Wire & Mesh',    tags:['Galvanized','Multiple Sizes'],     unit:'Roll' },
  { id:13, name:'Safety Gloves (PPE)',    cat:'Industrial', sub:'Safety',         tags:['CE Mark','EN388'],                 unit:'Pairs' },
  { id:14, name:'Industrial Valves',      cat:'Industrial', sub:'Engineering',    tags:['API Certified','SS/MS Options'],   unit:'Units' },
  { id:15, name:'Cotton Fabric (Plain)',  cat:'Consumer',   sub:'Textiles',       tags:['100% Cotton','OEM Ready'],         unit:'Metres' },
  { id:16, name:'Herbal Personal Care',   cat:'Consumer',   sub:'Personal Care',  tags:['GMP','Organic','Private Label'],   unit:'Units' },
  { id:17, name:'Kitchen Utensils Set',   cat:'Consumer',   sub:'Home',           tags:['SS 304','Food Safe'],              unit:'Sets' },
  { id:18, name:'Ayurvedic Supplements',  cat:'Consumer',   sub:'Wellness',       tags:['GMP Certified','FSSAI'],           unit:'Units' },
  { id:19, name:'Cotton Terry Towels',    cat:'Consumer',   sub:'Textiles',       tags:['400GSM','OEM Option'],             unit:'Pieces' },
  { id:20, name:'OEM Packaging Boxes',    cat:'Custom',     sub:'Packaging',      tags:['Custom Spec','MOQ Flexible'],      unit:'Units' },
  { id:21, name:'White-Label FMCG Kit',  cat:'Custom',     sub:'FMCG',           tags:['Private Label','Min 500 Units'],   unit:'Sets' },
  { id:22, name:'Bulk Commodity Program', cat:'Custom',     sub:'Contract',       tags:['Long-Term','Multi-Category'],      unit:'Contract' },
];

const categories = ['All', 'Agro', 'Industrial', 'Consumer', 'Custom'];
const accentMap   = { Agro: '#16a34a', Industrial: '#d97706', Consumer: '#7c3aed', Custom: '#0D6EFD' };

const ProductCard = ({ product }) => (
  <div className={styles.card}>
    <div className={styles.cardCat} style={{ '--acc': accentMap[product.cat] || 'var(--c-primary)' }}>
      {product.cat}
    </div>
    <h3 className={styles.cardName}>{product.name}</h3>
    <div className={styles.cardSub}>{product.sub}</div>
    <div className={styles.cardTags}>
      {product.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
    </div>
    <div className={styles.cardFooter}>
      <span className={styles.cardUnit}>Per {product.unit}</span>
      <Link to="/contact" className={styles.cardCta}>Quote →</Link>
    </div>
  </div>
);

const Products = () => {
  const [query,       setQuery]       = useState('');
  const [activecat,   setActivecat]   = useState('All');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return catalog.filter(p => {
      const matchCat  = activecat === 'All' || p.cat === activecat;
      const matchQ    = !q || p.name.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [query, activecat]);

  return (
    <main id="main-content">
      {/* ── PAGE HERO ── */}
      <section className="page-hero" aria-label="Products page hero">
        <div className="container">
          <p className="page-hero__label"><Link to="/">Home</Link> / Products</p>
          <h1 className="page-hero__h1">
            Product Catalog &<br />
            <em style={{ fontStyle:'italic', color:'rgba(255,255,255,0.5)' }}>Export Inventory</em>
          </h1>
          <p className="page-hero__sub">
            Browse our verified, export-ready product portfolio across all four trade divisions. Every product is sourced from certified suppliers.
          </p>
        </div>
      </section>

      {/* ── CATALOG ── */}
      <section className="section" aria-label="Product catalog">
        <div className="container">

          {/* Controls */}
          <div className={styles.controls}>
            <div className={styles.searchWrap}>
              <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Search products, categories, certifications…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label="Search products"
                autoComplete="off"
              />
              {query && (
                <button className={styles.searchClear} onClick={() => setQuery('')} aria-label="Clear search">✕</button>
              )}
            </div>
            <div className={styles.filters} role="group" aria-label="Filter by category">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`${styles.filterBtn} ${activecat === cat ? styles.filterBtnActive : ''}`}
                  onClick={() => setActivecat(cat)}
                  style={{ '--acc': accentMap[cat] || 'var(--c-primary)' }}
                  aria-pressed={activecat === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <div className={styles.resultCount} aria-live="polite">
            <span>{filtered.length}</span> product{filtered.length !== 1 ? 's' : ''} found
            {activecat !== 'All' && <span className={styles.resultCatTag}>{activecat}</span>}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>🔍</div>
              <h3>No products match your search</h3>
              <p>Try a broader term, or <Link to="/contact">contact us</Link> for custom sourcing.</p>
            </div>
          )}

          {/* Custom sourcing note */}
          <div className={styles.customNote}>
            <div className={styles.customNoteIcon}>📋</div>
            <div className={styles.customNoteText}>
              <strong>Need something not listed?</strong>
              <p>We handle custom procurement, OEM sourcing, and multi-category contracts. Our trade team can source virtually any product from India's manufacturing ecosystem.</p>
            </div>
            <Link to="/contact" className="cta-outline">Request Custom Sourcing</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Products;
