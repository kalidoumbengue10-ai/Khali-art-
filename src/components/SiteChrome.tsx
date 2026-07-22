import { useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, Mail, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { SITE, assetUrl } from '../data';

export function PillButton({ href, children, light = false, onClick }: { href: string; children: ReactNode; light?: boolean; onClick?: () => void }) {
  return (
    <a className={`pill-button ${light ? 'pill-light' : ''}`} href={href} onClick={onClick}>
      <span>{children}</span><i aria-hidden="true"><ArrowRight /></i>
    </a>
  );
}

export function SectionHead({ label, link, linkLabel = 'Voir la suite' }: { label: string; link?: string; linkLabel?: string }) {
  return (
    <div className="section-head">
      <span><b />{label}</span>
      {link && <a href={link}>{linkLabel}<ArrowRight /></a>}
    </div>
  );
}

export function Header({ cartCount, onCart, solid = false }: { cartCount: number; onCart: () => void; solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const links = [
    ['Œuvres', '#services'],
    ['Processus', '#preuve'],
    ['Méthode', '#methode'],
    ['L’artiste', '#artiste'],
  ];

  return (
    <header className={`header ${solid ? 'header-solid' : ''}`}>
      <a className="brand" href="#/" aria-label="Khalil Diallo Art — Accueil">
        <img src={assetUrl('/images/logo.jpeg')} alt="" />
        <span>Khalil Diallo<small>Art · Portraits au crayon</small></span>
      </a>
      <nav aria-label="Navigation principale">
        {solid
          ? <><a href="#/">Accueil</a><a href="#/boutique">Boutique</a><a href="#/proprietaire">Propriétaire</a></>
          : links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        <button className="nav-dot" type="button" onClick={onCart} aria-label={`Ouvrir le panier, ${cartCount} article${cartCount > 1 ? 's' : ''}`}>
          <ShoppingBag /><span>{cartCount}</span>
        </button>
      </nav>
      <a className="header-cta" href="#/boutique">Commander<i><ArrowRight /></i></a>
      <button className="menu" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <div className="mobile-nav">
          <a onClick={() => setOpen(false)} href="#/">Accueil</a>
          <a onClick={() => setOpen(false)} href="#/boutique">Boutique</a>
          <a onClick={() => setOpen(false)} href="#/proprietaire">Espace propriétaire</a>
          <button type="button" onClick={() => { setOpen(false); onCart(); }}>Panier ({cartCount})</button>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const whatsapp = `${SITE.whatsappBase}?text=${encodeURIComponent('Bonjour Khalil Diallo Art, je souhaite parler de mon portrait.')}`;
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div>
            <span className="footer-brand">Khalil Diallo Art</span>
            <h2>Votre histoire,<br />dessinée à la main.</h2>
          </div>
          <div className="footer-card">
            <MessageCircle />
            <span>Une photo, une émotion,<br />une idée de cadeau ?</span>
            <a href={whatsapp} target="_blank" rel="noreferrer">Écrivez à Khalil <ArrowRight /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Khalil Diallo Art</span>
          <span>{SITE.location} · +221 {SITE.phoneDisplay}</span>
          <div>
            <a href={`mailto:${SITE.email}`}><Mail /> Email</a>
            <a href="#/boutique">Boutique</a>
            <a href="#/proprietaire">Propriétaire</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

