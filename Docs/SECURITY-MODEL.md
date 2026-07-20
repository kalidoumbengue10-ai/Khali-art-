# SECURITY-MODEL — cible production

- Auth propriétaire par Supabase Auth avec MFA recommandé.
- RLS activée sur toutes les tables : lecture publique uniquement des produits actifs ; commandes lisibles par leur client et le propriétaire ; mutations catalogue réservées au propriétaire.
- Aucun secret ni `service_role` dans le navigateur.
- Routes mutantes : authentification, permission, validation Zod et vérification de propriété.
- Webhooks paiement : signature, anti-rejeu et idempotence par identifiant provider unique.
- Rate limiting sur connexion, création de commande et webhook.
- Données personnelles minimales, durée de conservation et suppression à confirmer.

## Limite de la V1 locale

Le code PIN et `localStorage` sont une protection d’interface, pas une frontière de sécurité de production. Aucun paiement réel ni donnée sensible ne doit y être stocké.

