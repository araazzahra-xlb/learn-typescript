/**
 * An online store is processing a customer's shopping cart.
 * The customer purchased:
 * 
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Mouse Pad           | 120000 |        1 |
 * 
 * Business Rules:
 * - Customers receive 10% discount if the total purchase exceeds Rp1,000,000.
 * - Only Premium members receive free shipping.
 * - Every purchased product increases the total item counter.
 * 
 * Additional Information: Current customer is Premium member.
 * 
 * Task:
 *  - Calculate subtotal.
 *  - Count the total purchased items using an increment operator.
 *  - Determine whether a discount should be applied.
 *  - Calculate the final payment.

 */

const keyboardPrice = 850000;
const keyboardQty = 1;

const wirelessMousePrice = 275000;
const wirelessMouseQty = 2;

const mousePadPrice = 120000;
const mousePadQty = 1;

const isPremiumMember = true;

const subTotal =
  keyboardPrice * keyboardQty +
  wirelessMousePrice * wirelessMouseQty +
  mousePadPrice * mousePadQty;

let totalItems = 0;

totalItems++;
totalItems++;
totalItems++;
totalItems++;

let discount = 0;

if (subTotal > 1000000) {
  discount = subTotal * 0.1;
}

let shippingCost = 0;

if (isPremiumMember) {
  shippingCost = 0;
}

const finalPayment = subTotal + discount + shippingCost;

console.log(`subTotal: `, subTotal);
console.log(`Total Items: `, totalItems);
console.log(`Total Items: `, totalItems);
console.log(`Discount: `, discount);
console.log(`Final Payment: `, finalPayment);
