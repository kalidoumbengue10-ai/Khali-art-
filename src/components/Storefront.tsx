import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Filter, ShoppingBag } from 'lucide-react';
import { GALLERY, assetUrl, formatXof } from '../data';
import { getProducts, subscribeStore } from '../lib/store';
import type { Product } from '../types';
import { Footer, Header, PillButton } from './SiteChrome';

export default function Storefront({ cartCount, onCart, onAdd }: { cartCount: number; onCart: () => void; onAdd: (product: Product) => void }) {
  const [products, setProducts] = useState(getProducts);
  const [filter, setFilter] = useState<'Tous' | 'A4' | 'A3' | 'A2+'>('Tous');
  const [added, setAdded] = useState<string | null>(null);

  useEffect(() => subscribeStore(() => setProducts(getProducts())), []);

  const visibleProducts = useMemo(() => products.filter((product) => product.active && (filter === 'Tous' || product.format === filter)), [products, filter]);

  const add = (product: Product) => {
    onAdd(product);
    setAdded(product.id);
    window.setTimeout(() => setAdded(null), 1200);
  };

  return (
    <main className="page-shell">
      <Header cartCount={cartCount} onCart={onCart} solid />
      <section className="shop-hero">
        <div className="wrap shop-hero-grid">
          <div><p className="eyebrow">Boutique · commandes limitées</p><h1>Un portrait<br />qui vous ressemble.</h1><p>Choisissez une base, ajoutez-la au panier et racontez votre idée directement à Khalil. Chaque œuvre est réalisée à la main à partir de votre photo.</p><div className="shop-hero-actions"><PillButton href="#catalogue" light>Voir les formats</PillButton><button type="button" onClick={onCart}><ShoppingBag /> Panier ({cartCount})</button></div></div>
          <figure><img src={assetUrl('/artworks/art-15.jpeg')} alt="Portrait de femme au crayon par Khalil Diallo Art" /><figcaption><span>Portrait Signature</span><small>Exemple de rendu · A3</small></figcaption></figure>
        </div>
      </section>

      <section className="catalogue wrap" id="catalogue">
        <div className="catalogue-head"><div><p className="eyebrow dark">Tarifs proposés</p><h2>Choisissez votre format.</h2><p>Les portraits présentés sont des exemples de savoir-faire. Votre commande sera une création personnalisée à partir de votre propre photo.</p></div><div className="filter-bar" aria-label="Filtrer par format"><Filter />{(['Tous', 'A4', 'A3', 'A2+'] as const).map((value) => <button type="button" key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{value}</button>)}</div></div>

        {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}>
          <div className="product-image"><img src={assetUrl(product.image)} alt={`Exemple ${product.name} au crayon`} loading="lazy" decoding="async" /><span>{product.badge}</span><small>{product.stock > 0 ? `${product.stock} créneau${product.stock > 1 ? 'x' : ''} indicatif${product.stock > 1 ? 's' : ''}` : 'Liste d’attente'}</small></div>
          <div className="product-copy"><div><span>{product.format}</span><h3>{product.name}</h3></div><p>{product.description}</p><div className="product-price"><strong>{formatXof(product.price)}</strong><small>Base à confirmer</small></div><button type="button" disabled={product.stock === 0} onClick={() => add(product)}>{added === product.id ? <><Check /> Ajouté au panier</> : <><span>Ajouter au panier</span><ArrowRight /></>}</button></div>
        </article>)}</div> : <div className="empty-state"><ShoppingBag /><h3>Aucune offre dans ce format.</h3><p>Choisissez un autre filtre ou demandez une composition particulière à Khalil.</p><button type="button" onClick={() => setFilter('Tous')}>Voir tous les formats</button></div>}
      </section>

      <section className="gallery-strip" aria-labelledby="gallery-title"><div className="wrap"><p className="eyebrow dark">Carnet d’atelier</p><h2 id="gallery-title">Des visages, des histoires,<br />des gestes en cours.</h2></div><div className="gallery-track">{GALLERY.map((image, index) => <figure key={image}><img src={assetUrl(image)} alt={`Œuvre ou étape d’atelier ${index + 1} de Khalil Diallo Art`} loading="lazy" decoding="async" /></figure>)}</div></section>

      <section className="shop-note"><div className="wrap"><div><p className="eyebrow">Paiement</p><h2>Wave, Orange Money<br />ou carte bancaire.</h2></div><div><p>Choisissez votre moyen au moment de la commande. L’encaissement automatisé sera disponible dès que les comptes marchands seront connectés ; jusque-là, Khalil confirme les instructions de paiement sur WhatsApp.</p><PillButton href="#catalogue" light>Choisir mon portrait</PillButton></div></div></section>
      <Footer />
    </main>
  );
}
