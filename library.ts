type Member = { id: string; name: string };
type Book = { id: string; title: string } & (
  | { status: 'available'; memberId?: never }
  | { status: 'issued'; memberId: string }
);

const books = new Map<string, Book>();
const member: Member = { id: 'M1', name: 'Ravi' };
const members = new Map([[member.id, member]]);

function isBook(value: unknown): value is Book {
  if (typeof value !== 'object' || value === null ||
      !('id' in value) || typeof value.id !== 'string' || !value.id.trim() ||
      !('title' in value) || typeof value.title !== 'string' || !value.title.trim() ||
      !('status' in value)) return false;
  if (value.status === 'available') return !('memberId' in value);
  return value.status === 'issued' && 'memberId' in value &&
    typeof value.memberId === 'string' && members.has(value.memberId);
}

function addBook(book: Extract<Book, { status: 'available' }>): Book {
  if (books.has(book.id)) throw new Error('Book ID already exists: ' + book.id);
  books.set(book.id, book);
  return book;
}

function findBook(id: string): Book {
  const book = books.get(id);
  if (!book) throw new Error('Unknown book ID: ' + id);
  return book;
}

function issueBook(bookId: string, memberId: string): Book {
  const book = findBook(bookId);
  if (!members.has(memberId)) throw new Error('Unknown member ID: ' + memberId);
  if (book.status === 'issued') throw new Error('Book is already issued: ' + bookId);
  const issued = { ...book, status: 'issued', memberId } as const;
  books.set(bookId, issued);
  return issued;
}

function returnBook(bookId: string): Book {
  const book = findBook(bookId);
  if (book.status === 'available') throw new Error('Book is already available: ' + bookId);
  const available = { id: book.id, title: book.title, status: 'available' } as const;
  books.set(bookId, available);
  return available;
}

function searchByTitle(title: string): Book[] {
  return [...books.values()].filter(book => book.title.toLowerCase().includes(title.toLowerCase()));
}

const seed: unknown = JSON.parse(`[
  {"id":"B1","title":"The Hobbit","status":"available"},
  {"id":"B2","title":"Dune","status":"issued","memberId":"M1"},
  {"id":"B3","title":"Missing borrower","status":"issued"},
  {"id":"B4","title":"Unexpected borrower","status":"available","memberId":"M1"}
]`);

if (!Array.isArray(seed)) throw new Error('Expected an array of books.');
for (const [index, record] of seed.entries()) {
  if (isBook(record)) books.set(record.id, record);
  else console.log('Rejected invalid book at JSON record', index + 1);
}

console.log('Added:', addBook({ id: 'B5', title: 'The Fellowship of the Ring', status: 'available' }));
console.log('Issued:', issueBook('B1', 'M1'));
for (const attempt of [() => issueBook('B1', 'M1'), () => issueBook('B5', 'M9'), () => returnBook('B9')]) {
  try {
    attempt();
    throw new Error('Expected operation to fail.');
  } catch (error) {
    if (!(error instanceof Error) || error.message === 'Expected operation to fail.') throw error;
    console.log(error.message);
  }
}
const returned = returnBook('B1');
if (returned.status !== 'available' || 'memberId' in returned) throw new Error('Invalid return state.');
console.log('Returned:', returned);
console.log('Search "the":', searchByTitle('the').map(book => book.title));
