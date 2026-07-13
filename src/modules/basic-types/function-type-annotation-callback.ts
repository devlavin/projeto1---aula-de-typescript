// TODO CartItem
type CartItem = {
  id: number;
  price: number;
};

// alias
type Address = {
  cep: string;
  default: boolean;
};

type Customer = {
  addresses: Address[];
};

//TODO ShoppingCart
type ShoppingCart = {
  cartItems: CartItem[];
};

//TODO criar váriavel do tipo shoppingCart contendo CartItem
const shoppingCart: ShoppingCart = {
  cartItems: [
    { id: 1000, price: 200 },
    { id: 1070, price: 100 },
    { id: 3000, price: 130 },
  ],
};

const addresses: Address[] = [
  { cep: '00000-000', default: false },
  { cep: '00000-001', default: true },
  { cep: '00000-002', default: false },
];

const customer: Customer = {
  addresses: addresses,
};

// **

type ApplyDiscountFn = (total: number, discount: number) => number;

const applyDiscount: ApplyDiscountFn = (
  total: number,
  discount: number,
): number => {
  return total - total * discount;
};

type CalculateTotalFn = (sC: ShoppingCart, callback: ApplyDiscountFn) => number;

let calculateTotal: CalculateTotalFn = (
  shoppingCart: ShoppingCart,
  applyDiscount: ApplyDiscountFn,
): number => {
  const total = shoppingCart.cartItems.reduce(
    (acc, item) => acc + item.price,
    0,
  );
  return applyDiscount(total, 0.1);
};

let getPrincipalAddress: (c: Customer) => Address | undefined;

getPrincipalAddress = (customer: Customer): Address | undefined => {
  return customer.addresses.find((address) => address.default);
};

//

const total = calculateTotal(shoppingCart, applyDiscount);

console.log(`Total do carrinho: R$ ${total.toFixed(2)}`);

const principalAddress = getPrincipalAddress(customer);

if (principalAddress !== undefined) {
  console.log(principalAddress);
}

export { calculateTotal, getPrincipalAddress };