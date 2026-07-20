# DATA-MODEL — cible production

## Entités

- `profiles`: id, role (`owner|client`), full_name, phone, created_at.
- `products`: id, slug, name, description, format, price_xof, image_url, active, stock_mode, stock_qty, created_at, updated_at.
- `orders`: id, order_number, user_id nullable, customer_name, phone, email nullable, location, payment_method, status, total_xof, note, created_at.
- `order_items`: id, order_id, product_id, product_name_snapshot, unit_price_xof, quantity.
- `payment_events`: id, provider, provider_event_id unique, order_id, status, payload_hash, created_at.

## V1 locale

Les mêmes formes sont sérialisées dans `localStorage`. Cela permet une démonstration sur un appareil mais ne synchronise pas les visiteurs réels avec le propriétaire.

