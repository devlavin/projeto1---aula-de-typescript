//let product: string = "Micro-ondas" - esse é mais verboso, pra string pode usar sem

let product =  "Micro-ondas"
let price = 647.52

//product.toLocaleUpperCase()
//price.toFixed(0)

export function display(product: string, price: number){
    console.log(product.toLocaleUpperCase(), price.toFixed(0))
}

display(product, price)