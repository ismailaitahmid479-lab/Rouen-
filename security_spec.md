# Spécification de sécurité — Rouen Bay Night (Commandes)

## 1. Invariants de données
1. **Confidentialité PII (`orders`)** : Les commandes contiennent des données personnelles (`customerName`, `phone`, `address`). Seul l'administrateur vérifié (`aitahmidi709@gmail.com` avec `email_verified == true`, ou présence dans `admins/{uid}`) peut exécuter `get`, `list`, `update`, ou `delete`.
2. **Création publique encadrée** : Tout client peut créer une commande (`allow create`) uniquement si :
   - L'identifiant `orderId` respecte `^[a-zA-Z0-9_\-]+$` et fait ≤ 128 caractères.
   - Le statut initial est forcé à `'new'`.
   - `createdAt == request.time` et `updatedAt == request.time`.
   - Aucun champ inconnu (shadow field) n'est accepté (`hasAll` + `hasOnly`).
   - Les montants (`subtotal`, `deliveryFee`, `total`, `itemCount`) sont cohérents et strictement bornés.
   - Si `hasAlcohol == true`, alors `ageVerified == true`.
3. **Atomicité des lignes (`orders/{orderId}/items/{itemId}`)** : Une ligne ne peut être créée que si la commande parente existe après le batch (`existsAfter`), garantissant zéro ligne orpheline.
4. **Intégrité des transitions** : Seul l'administrateur peut modifier une commande, et uniquement sur les champs `['status', 'updatedAt']` avec `updatedAt == request.time` et `createdAt == existing().createdAt`.
5. **Immuabilité des admins** : Aucune écriture client n'est autorisée sur `/admins/{adminId}`.

## 2. "Dirty Dozen" Payloads (12 tentatives bloquées)
1. **Lecture publique d'une commande** (`get /orders/ord-1` non authentifié) → `PERMISSION_DENIED`.
2. **Scraping de la liste des commandes** (`list /orders` par un client authentifié non-admin) → `PERMISSION_DENIED`.
3. **Usurpation d'e-mail non vérifié** (`email: 'aitahmidi709@gmail.com'`, `email_verified: false`) → `PERMISSION_DENIED`.
4. **Ghost / Shadow field à la création** (`{ ...validOrder, isAdmin: true }`) → `PERMISSION_DENIED`.
5. **Statut forcé à `'delivered'` à la création** (`status: 'delivered'`) → `PERMISSION_DENIED`.
6. **Falsification d'horodatage** (`createdAt: clientPastTimestamp` ≠ `request.time`) → `PERMISSION_DENIED`.
7. **Empoisonnement d'ID** (`orderId` de 200+ caractères ou contenant des espaces/symboles) → `PERMISSION_DENIED`.
8. **Commande d'alcool sans majorité** (`hasAlcohol: true, ageVerified: false`) → `PERMISSION_DENIED`.
9. **Total négatif ou incohérent** (`total: -5` ou `total: 0` avec `subtotal: 30`) → `PERMISSION_DENIED`.
10. **Injection de ligne orpheline** (`create /orders/non-existent/items/item-1` sans batch parent) → `PERMISSION_DENIED`.
11. **Modification client d'une commande** (`update /orders/ord-1` par un non-admin ou sur `total`) → `PERMISSION_DENIED`.
12. **Auto-élévation admin** (`create /admins/attacker-uid`) → `PERMISSION_DENIED`.
