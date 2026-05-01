/**
 * 🍽️ TipEasy - Restaurant Tip Calculator
 *
 * You're building TipEasy, an app that helps diners calculate the right
 * tip based on how they'd rate their dining experience. No more awkward
 * mental math at the table!
 *
 * Service Rating → Tip Percentage:
 *   - 1 (terrible)  → 5%
 *   - 2 (poor)      → 10%
 *   - 3 (okay)      → 15%
 *   - 4 (good)      → 20%
 *   - 5 (excellent) → 25%
 *
 * Return an object with:
 *   - tipPercentage: the percentage as a number (e.g., 15)
 *   - tipAmount: the calculated tip rounded to 2 decimal places
 *   - totalAmount: bill + tip rounded to 2 decimal places
 *
 * Rules:
 *   - If billAmount is 0 or negative, return null
 *   - If serviceRating is not an integer from 1 to 5, return null
 *
 * Example:
 *   calculateTip(50, 4)
 *   → { tipPercentage: 20, tipAmount: 10.00, totalAmount: 60.00 }
 *
 * @param {number} billAmount - The bill amount in dollars
 * @param {number} serviceRating - Service rating from 1 to 5
 * @returns {{ tipPercentage: number, tipAmount: number, totalAmount: number } | null}
 */
export function calculateTip(billAmount, serviceRating) {
  if(typeof billAmount !== "number" ||
    !Number.isFinite(billAmount) ||
    billAmount <= 0){
  	return null
  }
  if(!(serviceRating>=1 && serviceRating<=5 && typeof(serviceRating) === "number" && Number.isInteger(serviceRating))){
  	return null;
  }
  let tipAmount, totalAmount;
  if(serviceRating == 1){
  	tipAmount =  Number((0.05 * billAmount).toFixed(2));
  	totalAmount = Number((billAmount + tipAmount).toFixed(2));
  	return {"tipPercentage": 5, "tipAmount":  tipAmount, "totalAmount": totalAmount};
  }
  else if(serviceRating == 2){
  tipAmount =  Number(( 0.1 * billAmount).toFixed(2));
  	totalAmount = Number((billAmount + tipAmount).toFixed(2));
 
  	return {"tipPercentage": 10,  "tipAmount":  tipAmount, "totalAmount": totalAmount};
  }
  else if(serviceRating == 3){
  tipAmount =  Number(( 0.15 * billAmount).toFixed(2));
  	totalAmount = Number((billAmount + tipAmount).toFixed(2));
 
  	return {"tipPercentage": 15,  "tipAmount":  tipAmount, "totalAmount": totalAmount};
  }
  else if(serviceRating == 4){
  tipAmount =  Number((0.20 * billAmount).toFixed(2));
  	totalAmount = Number((billAmount + tipAmount).toFixed(2));
  	return {"tipPercentage": 20,  "tipAmount":  tipAmount, "totalAmount": totalAmount};
  }
  else {
  tipAmount =  Number((0.25 * billAmount).toFixed(2));
  	totalAmount = Number((billAmount + tipAmount).toFixed(2));
  	return {"tipPercentage": 25,  "tipAmount":  tipAmount, "totalAmount": totalAmount};
  }
}
