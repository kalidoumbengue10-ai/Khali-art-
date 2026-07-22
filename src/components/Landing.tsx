import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { FAQS, SITE, assetUrl, formatXof } from '../data';
import { getProducts, subscribeStore } from '../lib/store';
import type { Product } from '../types';
import { Footer, Header, PillButton, SectionHead } from './SiteChrome';

export default function Landing({ cartCount, onCart, onQuickAdd }: { cartCount: number; onCart: () => void; onQuickAdd: (product: Product) => void }) {
  const [faq, setFaq] = useState(0);
  const [products, setProducts] = useState(getProducts);
  const whatsapp = `${SITE.whatsappBase}?text=${encodeURIComponent('Bonjour Khalil Diallo Art, je souhaite commander un portrait personnalisé.')}`;

  useEffect(() => subscribeStore(() => setProducts(getProducts())), []);

  return (
    <main id="top">
      <Header cartCount={cartCount} onCart={onCart} />

      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-bg" src={assetUrl('/artworks/art-01.jpeg')} alt="Portrait hyperréaliste au crayon centré sur un regard" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-proof"><span className="proof-mark">KD</span><span>Chaque œuvre est réalisée<br />à la main au Sénégal</span></div>
        <div className="hero-copy">
          <p>Artiste portraitiste · Kaolack / Nioro</p>
          <h1 id="hero-title">Un visage.<br />Toute une histoire.</h1>
          <div className="hero-actions"><PillButton href="#/boutique" light>Commander mon portrait</PillButton><a href="#services">Voir les œuvres</a></div>
        </div>
        <a className="scroll" href="#intro">Entrer dans l’atelier <ChevronDown /></a>
      </section>

      <section className="intro wrap" id="intro">
        <SectionHead label="Le portrait autrement" link="#services" linkLabel="Voir les formats" />
        <p className="statement">Je dessine chaque portrait au <em>crayon</em>, avec précision, patience et passion, pour capturer bien plus qu’un visage : une histoire, une âme, une émotion. Une œuvre <em>faite main</em> pensée pour devenir <strong>un cadeau qui reste.</strong></p>
        <div className="trust-row"><span>100 % fait main</span><span>Formats A4 à A2+</span><span>Cadeaux personnels</span><span>Commandes limitées</span></div>
      </section>

      <section className="services wrap" id="services">
        <SectionHead label="Formats & tarifs proposés" link="#/boutique" linkLabel="Ouvrir la boutique" />
        <div className="services-title"><h2>Choisissez l’émotion.<br />Khalil dessine le reste.</h2><p>Chaque tarif est une base modifiable selon le nombre de visages, le cadrage et le niveau de détail.</p></div>
        <div className="service-grid">
          {products.filter((product) => product.active).slice(0, 4).map((product, index) => <article key={product.id} className={index === 1 ? 'featured' : ''}>
            <img src={assetUrl(product.image)} alt={`Exemple de ${product.name.toLowerCase()} réalisé par Khalil Diallo Art`} loading="lazy" decoding="async" />
            <div><small>0{index + 1} · Dès {formatXof(product.price)}</small><h3>{product.shortName}</h3><p>{product.description}</p><button type="button" onClick={() => onQuickAdd(product)} aria-label={`Ajouter ${product.name} au panier`}><ArrowRight /></button></div>
          </article>)}
        </div>
      </section>

      <section className="projects wrap" id="preuve">
        <SectionHead label="Du trait à la présence" link="#/boutique" linkLabel="Voir la collection" />
        <div className="project-intro"><h2>Le temps du dessin<br />devient votre preuve.</h2><p>Une même œuvre documentée dans l’atelier : le premier modelé, puis la présence finale. Une preuve réelle du processus manuel.</p></div>
        <div className="before-after">
          <figure><img src={assetUrl('/artworks/art-23.jpeg')} alt="Portrait en cours de construction au crayon" loading="lazy" decoding="async" /><figcaption><span>Le modelé</span><small>Ombres et volumes en cours</small></figcaption></figure>
          <figure><img src={assetUrl('/artworks/art-25.jpeg')} alt="Portrait finalisé au crayon" loading="lazy" decoding="async" /><figcaption><span>La présence</span><small>Portrait finalisé</small></figcaption></figure>
          <div className="ba-badge" aria-hidden="true"><ArrowRight /></div>
        </div>
      </section>

      <section className="method" id="methode"><div className="wrap">
        <SectionHead label="La méthode" />
        <div className="method-layout">
          <div><p className="kicker">Simple. Personnel. Maîtrisé.</p><h2>De votre photo<br />au dernier trait.</h2><PillButton href={whatsapp} light>Présenter mon idée</PillButton></div>
          <ol>{['Choisissez le format et partagez votre idée', 'Envoyez une photo nette sur WhatsApp', 'Validez la composition et le créneau', 'Recevez votre portrait finalisé'].map((step, index) => <li key={step}><span>0{index + 1}</span><h3>{step}</h3><ArrowRight /></li>)}</ol>
        </div>
      </div></section>

      <section className="workshop wrap" id="artiste">
        <SectionHead label="L’artiste" />
        <div className="workshop-grid">
          <img src={assetUrl('/artworks/art-26.jpeg')} alt="Portrait encadré dans l’atelier de Khalil Diallo Art" loading="lazy" decoding="async" />
          <div><p className="kicker">Khalil Diallo · Portraitiste</p><h2>La précision du graphite.<br />La chaleur du vivant.</h2><p>Chaque œuvre naît d’un regard patient sur votre photo. Khalil construit les volumes, les textures et la lumière à la main, pour que le portrait reste fidèle sans perdre l’émotion.</p><div className="mini-cards"><span><b>Kaolack · Nioro</b>Atelier au Sénégal</span><span><b>Une œuvre à la fois</b>Commandes limitées</span></div></div>
        </div>
      </section>

      <section className="testimonial">
        <img src={assetUrl('/artworks/art-17.jpeg')} alt="Portrait encadré présenté dans un espace de travail" loading="lazy" decoding="async" />
        <div className="quote-card"><span aria-hidden="true">“</span><blockquote>Je ne cherche pas seulement la ressemblance. Je cherche le détail qui fait revenir l’émotion.</blockquote><p>Khalil Diallo · conviction d’artiste</p><PillButton href="#/boutique">Choisir mon format</PillButton></div>
      </section>

      <section className="faq wrap" id="faq">
        <SectionHead label="Questions fréquentes" />
        <div className="faq-grid"><h2>Ce qu’il faut savoir<br />avant le premier trait.</h2><div>{FAQS.map((item, index) => <article key={item.question} className={faq === index ? 'open' : ''}><button type="button" onClick={() => setFaq(index === faq ? -1 : index)} aria-expanded={faq === index}><span>{item.question}</span><i>{faq === index ? '−' : '+'}</i></button><p>{item.answer}</p></article>)}</div></div>
      </section>

      <section className="final-cta" id="contact">
        <img src={assetUrl('/artworks/art-16.jpeg')} alt="Portrait encadré réalisé par Khalil Diallo Art" loading="lazy" decoding="async" />
        <div><p>Votre portrait commence ici</p><h2>Choisissez le format.<br />Racontez-nous l’histoire.</h2><div><PillButton href="#/boutique" light>Commander mon portrait</PillButton><a href={`tel:+${SITE.phoneInternational}`}><Phone /> Appeler Khalil</a></div></div>
      </section>

      <Footer />
    </main>
  );
}
