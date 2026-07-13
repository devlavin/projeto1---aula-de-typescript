//let programmer: { name: string; age: number; skills: string[] } = {
let programmer = {
  name: 'Kiuber',
  age: 35,
  skills: ['JavaScript', 'TypeScript'],
};

programmer.name = 'Donna';
programmer.age = 22;

export function showProgrammer(programmer: {
  name: string;
  age?: number;
  skills?: string[]; // ? sinal de opcional
}) {
  console.log(programmer);
}

showProgrammer(programmer);
showProgrammer({ name: 'Oberon', age: 31, skills: ['PHP'] });
