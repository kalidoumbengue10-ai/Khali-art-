# ORSAYN-PROJECT — Khalil Diallo Art

## 1. Identité du projet

- Nom : Khalil Diallo Art
- Type : site vitrine, boutique de portraits sur commande et espace propriétaire
- Secteur : art, portrait hyperréaliste au crayon
- Utilisateur principal : particuliers recherchant un cadeau personnel au Sénégal
- Objectif V1 : présenter le savoir-faire, recueillir des commandes qualifiées et permettre à Khalil de gérer son catalogue et ses commandes

## 2. Mode ORSAYN détecté

- Mode : per-client, une seule entreprise et un seul propriétaire
- Confiance : élevée
- Évolution possible : boutique connectée à Supabase et à un prestataire de paiement quand les comptes marchands seront fournis

## 3. Traduction technique non-jargon

- Le site public montre les œuvres, les tarifs proposés et le parcours de commande.
- Le panier et les commandes de démonstration restent sur l’appareil dans cette V1 locale.
- La commande finale ouvre WhatsApp avec un récapitulatif complet.
- L’espace propriétaire gère les offres, les prix, le stock et les commandes sur le même appareil.

## 4. Stack

- V1 : React, TypeScript, Vite, CSS, Lucide React, stockage local du navigateur.
- Production recommandée : Supabase (auth, Postgres, RLS, stockage images), API serveur validée par Zod, PayDunya ou autre prestataire compatible Wave/Orange Money, et Stripe/PayDunya pour la carte selon éligibilité.
- Déploiement : Cloudflare Pages/Workers ou Vercel, à confirmer.

## 5. Données et criticité

- Données : catalogue, commandes, nom, téléphone, email facultatif, ville, note client et choix de paiement.
- Criticité : moyenne, car données personnelles et intention de paiement.
- À valider avant production : politique de confidentialité, durée de conservation, consentement, suppression et export.

## 6. IA et automatisations

- Aucun agent IA en V1.
- Automatisation utile plus tard : notification de commande, confirmation email et statut WhatsApp.

## 7. Monétisation et livraison

- Vente à l’unité et portraits sur commande.
- Tarifs proposés : A4 25 000 FCFA, A3 45 000 FCFA, duo A3 65 000 FCFA, A2+ 85 000 FCFA.
- Paiement automatisé : à connecter avec des identifiants marchands réels.

## 8. Hypothèses et pivots

- Les portraits présentés sont des exemples de savoir-faire, pas des œuvres déclarées disponibles à la revente.
- Les prix sont des propositions demandées par le client et restent modifiables dans l’espace propriétaire.
- Les frais et délais de livraison sont à confirmer.

## 9. Délégations appliquées

- UX/UI : image-first éditorial sombre, ADN géométrique Dicko verrouillé.
- Backend : V1 locale simplifiée, modèle de données et sécurité de production documentés.

