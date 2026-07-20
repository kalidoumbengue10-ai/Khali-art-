# Conventions du projet

- Préserver l’ordre canonique de la landing documenté dans `Docs/DESIGN-SYSTEM.md`.
- Ne pas inventer avis, disponibilité, délais, frais, preuves ou intégrations de paiement.
- Les prix initiaux sont des propositions et doivent rester modifiables.
- Centraliser les données métier dans `src/data.ts` et le stockage dans `src/lib/store.ts`.
- Aucun secret dans le client. Aucun paiement réel sans backend signé.
- Conserver un seul système d’icônes : Lucide React.
- Tester à 375, 800 et 1280px ; focus visible et reduced motion obligatoires.

