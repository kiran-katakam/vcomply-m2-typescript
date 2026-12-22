import type { Student } from './practice-1.js';

type Payment =
  | { kind: 'cash' }
  | { kind: 'card'; last4: string }
  | { kind: 'upi'; upiId: string };

function describe(payment: Payment): string {
  switch (payment.kind) {
    case 'cash': return 'Cash';
    case 'card': return 'Card ending in ' + payment.last4;
    case 'upi': return 'UPI ' + payment.upiId;
  }
}

function groupBy<Item, Key>(items: readonly Item[], keyFunction: (item: Item) => Key): Map<Key, Item[]> {
  const groups = new Map<Key, Item[]>();
  for (const item of items) {
    const key = keyFunction(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return groups;
}

function isStudent(value: unknown): value is Student {
  return typeof value === 'object' && value !== null &&
    'name' in value && typeof value.name === 'string' &&
    'marks' in value && typeof value.marks === 'number' && Number.isFinite(value.marks) &&
    (!('email' in value) || typeof value.email === 'string');
}

for (const payment of [
  { kind: 'cash' },
  { kind: 'card', last4: '1738' },
  { kind: 'upi', upiId: 'ravi@example' },
] satisfies Payment[]) console.log(describe(payment));

console.log('Groups by first letter:', groupBy(['Ravi', 'Sara', 'Sam'], name => name[0]));

for (const json of ['{"name":"Ravi","marks":72}', '{"name":"Sara","marks":"35"}']) {
  const value: unknown = JSON.parse(json);
  console.log(isStudent(value) ? 'Accepted ' + value.name : 'Rejected invalid student');
}
