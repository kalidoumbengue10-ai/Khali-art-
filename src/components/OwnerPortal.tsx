import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BarChart3, CheckCircle2, Eye, EyeOff, Image, LockKeyhole, LogOut, Package, Plus, RefreshCw, Save, Settings, ShoppingBag, Trash2 } from 'lucide-react';
import { assetUrl, formatXof } from '../data';
import { getOrders, getProducts, hasOwnerPin, resetOwnerPin, resetProducts, saveProducts, setOwnerPin, subscribeStore, updateOrderStatus, verifyOwnerPin } from '../lib/store';
import type { Order, OrderStatus, Product } from '../types';

type Tab = 'overview' | 'products' | 'orders' | 'settings';

const statusLabels: Record<OrderStatus, string> = {
  nouvelle: 'Nouvelle',
  confirmée: 'Confirmée',
  'en-cours': 'En cours',
  terminée: 'Terminée',
  annulée: 'Annulée',
};

export default function OwnerPortal() {
  const [authenticated, setAuthenticated] = useState(false);
  const [pinExists, setPinExists] = useState(hasOwnerPin);
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<Tab>('overview');
  const [products, setProducts] = useState<Product[]>(getProducts);
  const [orders, setOrders] = useState<Order[]>(getOrders);
  const [saved, setSaved] = useState(false);

  useEffect(() => subscribeStore(() => { setProducts(getProducts()); setOrders(getOrders()); }), []);

  const stats = useMemo(() => ({
    activeProducts: products.filter((product) => product.active).length,
    newOrders: orders.filter((order) => order.status === 'nouvelle').length,
    pendingValue: orders.filter((order) => !['terminée', 'annulée'].includes(order.status)).reduce((sum, order) => sum + order.total, 0),
    totalOrders: orders.length,
  }), [products, orders]);

  const authenticate = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\d{4,8}$/.test(pin)) {
      setAuthError('Utilisez un code de 4 à 8 chiffres.');
      return;
    }
    if (!pinExists) {
      await setOwnerPin(pin);
      setPinExists(true);
      setAuthenticated(true);
      setAuthError('');
      return;
    }
    if (await verifyOwnerPin(pin)) {
      setAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Code incorrect. Réessayez.');
    }
  };

  const updateProduct = <K extends keyof Product>(id: string, key: K, value: Product[K]) => {
    setProducts((current) => current.map((product) => product.id === id ? { ...product, [key]: value } : product));
    setSaved(false);
  };

  const persistProducts = () => {
    saveProducts(products);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  };

  const addProduct = () => {
    const next: Product = {
      id: `offre-${Date.now()}`,
      name: 'Nouvelle offre',
      shortName: 'Nouvelle offre',
      description: 'Décrivez ce portrait et ce qui est inclus.',
      format: 'A3',
      price: 45000,
      image: '/artworks/art-07.jpeg',
      active: false,
      stock: 1,
      badge: 'Nouveau',
    };
    setProducts((current) => [next, ...current]);
    setSaved(false);
  };

  if (!authenticated) {
    return <main className="owner-login"><a className="owner-back" href="#/"><ArrowLeft /> Retour au site</a><div className="owner-login-panel"><img src={assetUrl('/images/logo.jpeg')} alt="Logo Khalil Diallo Art" /><p className="eyebrow">Espace propriétaire</p><h1>{pinExists ? 'Bienvenue, Khalil.' : 'Créez votre accès.'}</h1><p>{pinExists ? 'Saisissez votre code pour gérer les offres et les commandes.' : 'Choisissez un code local de 4 à 8 chiffres. Cette V1 protège seulement l’interface sur cet appareil.'}</p><form onSubmit={authenticate}><label htmlFor="owner-pin">Code propriétaire</label><div className="pin-input"><LockKeyhole /><input id="owner-pin" type={showPin ? 'text' : 'password'} inputMode="numeric" autoComplete="current-password" value={pin} onChange={(event) => setPin(event.target.value.replace(/\D/g, '').slice(0, 8))} aria-invalid={Boolean(authError)} autoFocus /><button type="button" onClick={() => setShowPin(!showPin)} aria-label={showPin ? 'Masquer le code' : 'Afficher le code'}>{showPin ? <EyeOff /> : <Eye />}</button></div>{authError && <small className="form-error">{authError}</small>}<button className="login-submit" type="submit">{pinExists ? 'Ouvrir le tableau de bord' : 'Créer mon accès'}</button></form><div className="prototype-note"><LockKeyhole /><span>Pour une mise en ligne, remplacez ce code local par Supabase Auth et une vraie politique de rôles.</span></div></div></main>;
  }

  return (
    <main className="owner-app">
      <aside className="owner-sidebar">
        <a className="owner-logo" href="#/"><img src={assetUrl('/images/logo.jpeg')} alt="" /><span>Khalil Diallo<small>Propriétaire</small></span></a>
        <nav aria-label="Navigation propriétaire">
          <button className={tab === 'overview' ? 'active' : ''} type="button" onClick={() => setTab('overview')}><BarChart3 /> Vue d’ensemble</button>
          <button className={tab === 'products' ? 'active' : ''} type="button" onClick={() => setTab('products')}><Package /> Produits</button>
          <button className={tab === 'orders' ? 'active' : ''} type="button" onClick={() => setTab('orders')}><ShoppingBag /> Commandes{stats.newOrders > 0 && <span>{stats.newOrders}</span>}</button>
          <button className={tab === 'settings' ? 'active' : ''} type="button" onClick={() => setTab('settings')}><Settings /> Réglages</button>
        </nav>
        <div className="owner-sidebar-bottom"><a href="#/">Voir le site</a><button type="button" onClick={() => setAuthenticated(false)}><LogOut /> Se déconnecter</button></div>
      </aside>

      <section className="owner-content">
        <header className="owner-topbar"><div><p className="eyebrow dark">Atelier numérique</p><h1>{tab === 'overview' ? 'Vue d’ensemble' : tab === 'products' ? 'Catalogue & tarifs' : tab === 'orders' ? 'Commandes' : 'Réglages'}</h1></div><div className="owner-live"><i /> Données locales</div></header>

        {tab === 'overview' && <div className="dashboard-view">
          <div className="stat-grid"><article><Package /><span>Offres actives</span><strong>{stats.activeProducts}</strong><small>sur {products.length} produits</small></article><article><ShoppingBag /><span>Nouvelles commandes</span><strong>{stats.newOrders}</strong><small>{stats.totalOrders} au total</small></article><article><BarChart3 /><span>Valeur à confirmer</span><strong>{formatXof(stats.pendingValue)}</strong><small>hors commandes terminées</small></article></div>
          <div className="dashboard-grid"><article className="recent-orders"><div className="panel-title"><div><p className="eyebrow dark">Activité</p><h2>Dernières commandes</h2></div><button type="button" onClick={() => setTab('orders')}>Tout voir</button></div>{orders.length ? orders.slice(0, 5).map((order) => <div className="order-row" key={order.id}><span>{order.id}<small>{new Date(order.createdAt).toLocaleDateString('fr-FR')}</small></span><b>{order.customer.name}</b><strong>{formatXof(order.total)}</strong><i className={`status status-${order.status}`}>{statusLabels[order.status]}</i></div>) : <div className="owner-empty"><ShoppingBag /><h3>Aucune commande sur cet appareil.</h3><p>Les commandes créées dans le panier apparaîtront ici.</p></div>}</article><article className="owner-warning"><LockKeyhole /><p className="eyebrow">Avant la mise en ligne</p><h2>Connecter la vraie base de données.</h2><p>Le stockage local démontre le parcours, mais il ne synchronise pas les commandes de vos visiteurs. Supabase et les webhooks de paiement sont nécessaires en production.</p><button type="button" onClick={() => setTab('settings')}>Voir les étapes</button></article></div>
        </div>}

        {tab === 'products' && <div className="products-view">
          <div className="owner-actions"><p>Modifiez les prix proposés, le stock indicatif et la visibilité de chaque offre.</p><div><button className="secondary" type="button" onClick={addProduct}><Plus /> Ajouter une offre</button><button className="primary" type="button" onClick={persistProducts}>{saved ? <CheckCircle2 /> : <Save />}{saved ? 'Enregistré' : 'Enregistrer'}</button></div></div>
          <div className="product-admin-list">{products.map((product) => <article key={product.id}><img src={assetUrl(product.image)} alt="" /><div className="admin-product-fields"><div className="admin-product-head"><input aria-label="Nom du produit" value={product.name} onChange={(event) => updateProduct(product.id, 'name', event.target.value)} /><label className="switch"><input type="checkbox" checked={product.active} onChange={(event) => updateProduct(product.id, 'active', event.target.checked)} /><span />{product.active ? 'Visible' : 'Masqué'}</label></div><textarea aria-label="Description" rows={2} value={product.description} onChange={(event) => updateProduct(product.id, 'description', event.target.value)} /><div className="admin-product-meta"><label>Format<select value={product.format} onChange={(event) => updateProduct(product.id, 'format', event.target.value as Product['format'])}><option>A4</option><option>A3</option><option>A2+</option></select></label><label>Prix FCFA<input type="number" min="0" step="1000" value={product.price} onChange={(event) => updateProduct(product.id, 'price', Math.max(0, Number(event.target.value)))} /></label><label>Créneaux<input type="number" min="0" value={product.stock} onChange={(event) => updateProduct(product.id, 'stock', Math.max(0, Number(event.target.value)))} /></label><label>Image<select value={product.image} onChange={(event) => updateProduct(product.id, 'image', event.target.value)}>{Array.from({ length: 27 }, (_, index) => `/artworks/art-${String(index + 1).padStart(2, '0')}.jpeg`).map((image, index) => <option value={image} key={image}>Œuvre {index + 1}</option>)}</select></label></div></div><button className="delete-product" type="button" onClick={() => { if (window.confirm(`Supprimer « ${product.name} » ?`)) setProducts((current) => current.filter((item) => item.id !== product.id)); }} aria-label={`Supprimer ${product.name}`}><Trash2 /></button></article>)}</div>
        </div>}

        {tab === 'orders' && <div className="orders-view">{orders.length ? <div className="orders-table-wrap"><table><thead><tr><th>Commande</th><th>Client</th><th>Articles</th><th>Paiement</th><th>Total</th><th>Statut</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><strong>{order.id}</strong><small>{new Date(order.createdAt).toLocaleString('fr-FR')}</small></td><td><strong>{order.customer.name}</strong><small>{order.customer.phone}<br />{order.customer.location}</small></td><td>{order.items.map((item) => <span key={`${order.id}-${item.productId}`}>{item.quantity} × {item.name}</span>)}</td><td>{order.paymentMethod === 'wave' ? 'Wave' : order.paymentMethod === 'orange-money' ? 'Orange Money' : 'Carte'}</td><td><strong>{formatXof(order.total)}</strong></td><td><select className={`status-select status-${order.status}`} value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value as OrderStatus)}>{(Object.keys(statusLabels) as OrderStatus[]).map((status) => <option value={status} key={status}>{statusLabels[status]}</option>)}</select></td></tr>)}</tbody></table></div> : <div className="owner-empty large"><ShoppingBag /><h3>Aucune commande pour le moment.</h3><p>Testez le parcours depuis la boutique sur cet appareil.</p><a href="#/boutique">Ouvrir la boutique</a></div>}</div>}

        {tab === 'settings' && <div className="settings-view"><article><RefreshCw /><div><h2>Réinitialiser le catalogue</h2><p>Restaure les huit offres et les prix proposés d’origine.</p></div><button type="button" onClick={() => { if (window.confirm('Restaurer le catalogue initial ?')) resetProducts(); }}>Restaurer</button></article><article><LockKeyhole /><div><h2>Réinitialiser le code local</h2><p>Supprime le code propriétaire de cet appareil et revient à l’écran de création.</p></div><button className="danger" type="button" onClick={() => { if (window.confirm('Supprimer le code propriétaire local ?')) { resetOwnerPin(); setAuthenticated(false); setPinExists(false); setPin(''); } }}>Réinitialiser</button></article><article className="production-card"><Image /><div><p className="eyebrow">Passage en production</p><h2>À connecter avant de vendre en ligne</h2><ul><li>Supabase Auth + base Postgres avec RLS</li><li>Stockage distant des œuvres et commandes</li><li>Compte marchand Wave / Orange Money</li><li>Prestataire carte et webhooks signés</li><li>Politique de confidentialité et conditions de vente</li><li>Frais, zones et délais de livraison confirmés</li></ul></div></article></div>}
      </section>
    </main>
  );
}
