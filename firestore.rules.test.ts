/**
 * Security rules test specification covering the "Dirty Dozen" adversarial payloads
 * documented in security_spec.md for Rouen Bay Night Firestore rules.
 *
 * Run against the Firestore emulator when @firebase/rules-unit-testing is installed:
 *   firebase emulators:exec --only firestore "npx tsx firestore.rules.test.ts"
 */

export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    name: 'Unauthenticated get on /orders/ord-1',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin authenticated list on /orders',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Spoofed admin email with email_verified=false',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field (isAdmin: true) injected on order create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Order created with status="delivered" instead of "new"',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Order created with spoofed client createdAt timestamp',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Order ID poisoning (>128 chars or illegal characters)',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Alcohol order created with hasAlcohol=true and ageVerified=false',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Negative or mismatched order total',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Orphan or post-hoc order item creation without brand-new parent batch',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Client updating order total or non-admin updating status',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Client attempting to write /admins/{uid}',
    expected: 'PERMISSION_DENIED',
  },
] as const;
