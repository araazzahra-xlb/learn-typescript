/**
 * An online marketplace sells thousands of products every day.
 * To display complete product information, the system stores a product code, product name, selling price,
 * stock quantity, product weight, average customer rating, and whether the product is currently discounted.
 *
 * Task:
 * 1. Define a proper type for the product information.
 * 2. Implement a type that you defined on 3 products data.
 *
 * display the product data using console.log.
 */

type marketplace = {
  code: string;
  name: string;
  sellingprice: number;
  stockQuantity: number | null;
  weight: number;
  customerRating: string;
  discStatus: boolean;
};

const product1: marketplace = {
  code: `111`,
  name: `laptop`,
  sellingprice: 9000000,
  stockQuantity: 3,
  weight: 3,
  customerRating: `5`,
  discStatus: true,
};

const product2: marketplace = {
  code: `222`,
  name: `lisptick`,
  sellingprice: 300000,
  stockQuantity: 5,
  weight: 0.3,
  customerRating: `4`,
  discStatus: false,
};

const product3: marketplace = {
  code: `1212`,
  name: `serum`,
  sellingprice: 250000,
  stockQuantity: null,
  weight: 0.5,
  customerRating: `3`,
  discStatus: false,
};

console.log(`Product Code: {product1.code}`);
console.log(`Product Name: {product1.name}`);
console.log(`Selling Price: {product1.sellingPrice}`);
console.log(`Quantity: {product1.stockQuantity}`);
console.log(`Weight: {product1.weight}`);
console.log(`Customer Rating: {product1.customerRating}`);
console.log(`Discount Status: {product1.discStatus}`);

console.log(`Product Code: {product2.code}`);
console.log(`Product Name: {product2.name}`);
console.log(`Selling Price: {product2.sellingPrice}`);
console.log(`Quantity: {product2.stockQuantity}`);
console.log(`Weight: {product2.weight}`);
console.log(`Customer Rating: {product2.customerRating}`);
console.log(`Discount Status: {product2.discStatus}`);

console.log(`Product Code: {product3.code}`);
console.log(`Product Name: {product3.name}`);
console.log(`Selling Price: {product3.sellingPrice}`);
console.log(`Quantity: {product3.stockQuantity}`);
console.log(`Weight: {product3.weight}`);
console.log(`Customer Rating: {product3.customerRating}`);
console.log(`Discount Status: {product3.discStatus}`);
