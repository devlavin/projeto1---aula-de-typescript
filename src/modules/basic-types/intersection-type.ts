export const bootstrap = (): void => {

  type Person = {
    name: string;
    age: number;
  };

  type Employee = {
    departament: string;
  };

  type Customer = {
    wishlist: string[];
  };

  type EmployeeDetails = Person & Employee

  const employee: EmployeeDetails = {
    name: 'Kara',
    age: 35,
    departament: 'TI'
  };

  type CustomerDetails = Person & Customer

  const customer: CustomerDetails = {
    name: 'Barry',
    age: 37,
    wishlist: ['Smarthphone', 'Laptop', 'Headphone']
  };

  console.log('Employee details:', employee)
  console.log('Customer details:', customer)
};
