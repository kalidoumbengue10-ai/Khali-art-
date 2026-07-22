import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Banknote, CheckCircle2, CreditCard, Minus, Plus, ShieldCheck, Smartphone, Trash2, X } from 'lucide-react';
import { SITE, assetUrl, formatXof } from '../data';
import { createOrder } from '../lib/store';
import type { CartLine, Customer, Order, PaymentMethod } from '../types';

const emptyCustomer: Customer = { name: '', phone: '', email: '', location: '', note: '' };

export default function CartDrawer({ open, lines, onClose, onQuantity, onClear }: { open: boolean; lines: CartLine[]; onClose: () => void; onQuantity: (id: string, quantity: number) => void; onClear: () => void }) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [payment, setPayment] = useState<PaymentMethod>('wave');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const total = useMemo(() => lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0), [lines]);

  const close = () => {
    onClose();
    window.setTimeout(() => {
      if (!lines.length) {
        setStep('cart');
        setCustomer(emptyCustomer);
        setCreatedOrder(null);
        setErrors({});
      }
    }, 220);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (customer.name.trim().length < 2) nextErrors.name = 'Ajoutez votre nom complet.';
    if (customer.phone.replace(/\D/g, '').length < 8) nextErrors.phone = 'Ajoutez un numéro joignable.';
    if (customer.location.trim().length < 2) nextErrors.location = 'Indiquez votre ville ou quartier.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const order: Order = {
      id: `KDA-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      customer,
      items: lines.map((line) => ({ productId: line.product.id, name: line.product.name, format: line.product.format, price: line.product.price, quantity: line.quantity })),
      total,
      paymentMethod: payment,
      status: 'nouvelle',
    };
    createOrder(order);
    setCreatedOrder(order);
    onClear();
    setStep('success');
  };

  const whatsappUrl = createdOrder ? `${SITE.whatsappBase}?text=${encodeURIComponent([
    `Bonjour Khalil Diallo Art, je confirme ma commande ${createdOrder.id}.`,
    '',
    ...createdOrder.items.map((item) => `• ${item.quantity} × ${item.name} (${item.format}) — ${formatXof(item.price * item.quantity)}`),
    '',
    `Total proposé : ${formatXof(createdOrder.total)}`,
    `Paiement choisi : ${createdOrder.paymentMethod === 'wave' ? 'Wave' : createdOrder.paymentMethod === 'orange-money' ? 'Orange Money' : 'Carte bancaire'}`,
    `Nom : ${createdOrder.customer.name}`,
    `Téléphone : ${createdOrder.customer.phone}`,
    `Lieu : ${createdOrder.customer.location}`,
    createdOrder.customer.note ? `Note : ${createdOrder.customer.note}` : '',
    '',
    'Merci de me confirmer le créneau, le tarif final et les instructions de paiement.',
  ].filter(Boolean).join('\n'))}` : '#';

  return (
    <div className={`drawer-layer ${open ? 'open' : ''}`} aria-hidden={!open}>
      <button className="drawer-backdrop" type="button" onClick={close} aria-label="Fermer le panier" />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-head"><div><span>Commande personnalisée</span><h2 id="cart-title">{step === 'cart' ? 'Votre panier' : step === 'checkout' ? 'Vos coordonnées' : 'Commande enregistrée'}</h2></div><button type="button" onClick={close} aria-label="Fermer"><X /></button></div>

        {step === 'cart' && <>
          <div className="cart-lines">{lines.length ? lines.map((line) => <article key={line.product.id}><img src={assetUrl(line.product.image)} alt="" /><div><span>{line.product.format}</span><h3>{line.product.shortName}</h3><strong>{formatXof(line.product.price)}</strong><div className="quantity"><button type="button" onClick={() => onQuantity(line.product.id, line.quantity - 1)} aria-label="Retirer une unité"><Minus /></button><b>{line.quantity}</b><button type="button" onClick={() => onQuantity(line.product.id, line.quantity + 1)} aria-label="Ajouter une unité"><Plus /></button></div></div><button className="remove" type="button" onClick={() => onQuantity(line.product.id, 0)} aria-label={`Supprimer ${line.product.name}`}><Trash2 /></button></article>) : <div className="cart-empty"><Banknote /><h3>Le panier attend votre histoire.</h3><p>Ajoutez un format depuis la boutique pour préparer votre commande.</p><a href="#/boutique" onClick={close}>Voir les portraits <ArrowRight /></a></div>}</div>
          {lines.length > 0 && <div className="drawer-total"><div><span>Total proposé</span><strong>{formatXof(total)}</strong></div><p>Le tarif final et le créneau sont confirmés par Khalil avant paiement.</p><button type="button" onClick={() => setStep('checkout')}>Continuer <ArrowRight /></button></div>}
        </>}

        {step === 'checkout' && <form className="checkout" onSubmit={submit} noValidate>
          <button className="back-link" type="button" onClick={() => setStep('cart')}><ArrowLeft /> Retour au panier</button>
          <div className="field"><label htmlFor="customer-name">Nom complet</label><input id="customer-name" value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} aria-invalid={Boolean(errors.name)} />{errors.name && <small>{errors.name}</small>}</div>
          <div className="field"><label htmlFor="customer-phone">Téléphone / WhatsApp</label><input id="customer-phone" inputMode="tel" placeholder="Ex. 77 000 00 00" value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} aria-invalid={Boolean(errors.phone)} />{errors.phone && <small>{errors.phone}</small>}</div>
          <div className="field"><label htmlFor="customer-email">Email <span>facultatif</span></label><input id="customer-email" type="email" value={customer.email} onChange={(event) => setCustomer({ ...customer, email: event.target.value })} /></div>
          <div className="field"><label htmlFor="customer-location">Ville / quartier</label><input id="customer-location" value={customer.location} onChange={(event) => setCustomer({ ...customer, location: event.target.value })} aria-invalid={Boolean(errors.location)} />{errors.location && <small>{errors.location}</small>}</div>
          <fieldset className="payment-options"><legend>Moyen de paiement souhaité</legend>
            <label className={payment === 'wave' ? 'selected' : ''}><input type="radio" name="payment" checked={payment === 'wave'} onChange={() => setPayment('wave')} /><Smartphone /><span><b>Wave</b><small>Instructions sur WhatsApp</small></span></label>
            <label className={payment === 'orange-money' ? 'selected' : ''}><input type="radio" name="payment" checked={payment === 'orange-money'} onChange={() => setPayment('orange-money')} /><Smartphone /><span><b>Orange Money</b><small>Instructions sur WhatsApp</small></span></label>
            <label className={payment === 'card' ? 'selected' : ''}><input type="radio" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} /><CreditCard /><span><b>Carte bancaire</b><small>Passerelle à connecter</small></span></label>
          </fieldset>
          <div className="field"><label htmlFor="customer-note">Votre idée <span>facultatif</span></label><textarea id="customer-note" rows={3} placeholder="Anniversaire, couple, famille, hommage…" value={customer.note} onChange={(event) => setCustomer({ ...customer, note: event.target.value })} /></div>
          <div className="security-note"><ShieldCheck /><p>Aucune donnée bancaire n’est saisie ici. Khalil confirme personnellement le créneau, le prix final et le paiement.</p></div>
          <div className="checkout-total"><span>Total proposé</span><strong>{formatXof(total)}</strong></div>
          <button className="checkout-submit" type="submit">Enregistrer la commande <ArrowRight /></button>
        </form>}

        {step === 'success' && createdOrder && <div className="order-success"><CheckCircle2 /><span>{createdOrder.id}</span><h3>Votre commande est prête à être envoyée.</h3><p>Elle est conservée sur cet appareil. Envoyez maintenant le récapitulatif à Khalil pour confirmer le créneau et le paiement.</p><a href={whatsappUrl} target="_blank" rel="noreferrer">Continuer sur WhatsApp <ArrowRight /></a><button type="button" onClick={close}>Fermer</button></div>}
      </aside>
    </div>
  );
}
