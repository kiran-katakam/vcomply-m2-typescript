export interface Student {
  name: string;
  marks: number;
  email?: string;
}

function largest(numbers: readonly number[]): number | undefined {
  return numbers.reduce<number | undefined>(
    (highest, number) => highest === undefined || number > highest ? number : highest,
    undefined,
  );
}

const students: Student[] = [
  { name: 'Ravi', marks: 72, email: 'ravi@example.com' },
  { name: 'Sara', marks: 35 },
  { name: 'John', marks: 90 },
];

const highest = largest(students.map(student => student.marks));
console.log('Largest:', largest([-8, -2, -5]), '| Empty:', largest([]));
console.log('Topper:', students.find(student => student.marks === highest)?.name);

// largest(['8']); // TS2322: Type 'string' is not assignable to type 'number'.
// const missingMarks: Student = { name: 'Ravi' }; // TS2741: Property 'marks' is missing.
// const wrongEmail: Student = { name: 'Ravi', marks: 72, email: 42 }; // TS2322: Type 'number' is not assignable to type 'string'.
