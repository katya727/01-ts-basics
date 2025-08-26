interface product {
  readonly id: number;
  name: string;
  price: number;
  description?: string;
}

const product: product = {
  id: 1,
  name: "Laptop",
  price: 35000,
};

console.log(product);
