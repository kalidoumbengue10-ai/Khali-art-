# Khalil Diallo Art

Site vitrine, boutique et espace propriétaire pour les portraits hyperréalistes de Khalil Diallo.

## Lancer le projet

Le plus simple sous Windows : double-cliquez sur `DEMARRER-SITE.cmd`.

Ou depuis un terminal :

```bash
npm install
npm run dev
```

- Accueil : `http://localhost:3000/`
- Boutique client : `http://localhost:3000/#/boutique`
- Espace propriétaire : `http://localhost:3000/#/proprietaire`

Au premier accès propriétaire, créez un code local de 4 à 8 chiffres.

## Limite importante de la V1

Le panier, le catalogue, le code propriétaire et les commandes utilisent `localStorage`. Ce mode est adapté à la démonstration locale, mais pas à une vente publique multi-appareils. Avant mise en ligne, connecter Supabase Auth/Postgres/RLS et un prestataire de paiement disposant de comptes marchands Wave, Orange Money et carte.

Les tarifs sont des propositions initiales modifiables dans l’espace propriétaire. Les frais, délais et conditions de vente restent à confirmer.
