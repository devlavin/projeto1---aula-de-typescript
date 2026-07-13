type Salary = number | string;

type Programmer = {
  // type alias aqui
  name: string;
  age?: number;
  skills?: string[]; // ? sinal de opcional
  contact: { email: string; phone: string };
  salary?: Salary;
};

export function showProgrammer(programmer: Programmer) {
  console.log(programmer);
}

showProgrammer({
  name: 'Oberon',
  skills: ['PHP'],
  contact: { email: 'oberon2@gmail.com', phone: '+ 55 11 98888-7777' },
  salary: 1235.14
});
