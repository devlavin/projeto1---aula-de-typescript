// TODO CartItem
type CartItem = {
  id: number;
  price: number;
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
//TODO funçao do tipo void pra somar os valores de itens
export function calculateTotal(shoppingCart: ShoppingCart) : void {
  const total = shoppingCart.cartItems.reduce(
    (acc, item) => acc + item.price,
    0,
  );
  console.log(`Total do carrinho: R$${total.toFixed(2)}`);
}

calculateTotal(shoppingCart);
