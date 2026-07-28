/**
 * An e-commerce platform is preparing a flash sale event. Before the discount calculation begins,
 * the system temporarily stores several pieces of information as individual variables.
 *
 * A customer wants to purchase a Mechanical Keyboard RGB with the product code KBR-001.
 * The original price of the product is 850000 rupiahs,
 * and the flash sale offers a 25% discount. The customer plans to buy 2 keyboards.
 * Because the customer is a premium member, they are eligible for free shipping.
 * The current stock available in the warehouse is 18 units.
 *
 * Task:
 * 1. Identify every value that should become a variable.
 * 2. Choose an appropriate variable name for each value.
 * 3. Determine the correct data type.
 * 4. Declare all variables in TypeScript.
 * 5. Display the product data using console.log.
 */

type customer = {
  customerName: string;
  adress: string;
  zipCode: string;
  premiumMember: boolean;
};

type product = {
  productName: string;
  productCode: string;
  productPrice: number;
  stock: number;
  quantity: number;
};

const araCustomer: customer = {
  customerName: `ara`,
  adress: `suhat`,
  zipCode: `116`,
  premiumMember: true,
};

const araProduct: product = {
  productName: `RBG Keyboard`,
  productCode: `KBR-001`,
  productPrice: 85000,
  stock: 18,
  quantity: 2,
};

console.log(`Name: ${araCustomer.customerName}`);
console.log(`Adress: ${araCustomer.adress}`);
console.log(`Zip Code: ${araCustomer.zipCode}`);
console.log(`Free shipping? : ${araCustomer.customerName}`);

console.log(`Product: ${araProduct.productName}`);
console.log(`Product Price: ${araProduct.productPrice}`);
console.log(`Product Quantity: ${araProduct.quantity}`);
