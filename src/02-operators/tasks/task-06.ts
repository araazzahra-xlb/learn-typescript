/**
 * An internet café charges customers Rp8,000 per hour.
 * Customers are billed for every started hour. If the total playing time exceeds 5 hours, they receive a 15% discount.
 * Today, a customer used a computer for:
 * 7 hours and 35 minutes
 *
 *
 * You need to determine:
 * - Total playing time in minutes
 * - Remaining minutes after full hours
 * - Total billed hours
 * - Total payment before discount
 * - Discount amount
 * - Final payment
 */

const priceHour = 8000;

const hours = 7;
const minutes = 35;

/** Change To Minutes */
const totalMinutes = hours * 60 + 35;

/** Remaining Minutes */
const remainingMinutes = totalMinutes % 60;
