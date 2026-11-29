/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */




/*
  The Pizza Delivery Tragedy:
  Ahmed ordered a pepperoni pizza, Khaled sent the order total as a string ("85"),
  added a 15 tip plus 1 extra pound, and delivered it after a 60-minute wait.
*/
// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName="Ahmed";
const pizzaFlavor="pepperoni";

// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel=10;
let isPizzaHot=true;
let deliveryAddress="Cairo";
console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);




// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let orderTotal="85";
let tip=15;
let extraPound=Number(true);
let pizzaCoast =Number(orderTotal)+extraPound;



// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill=pizzaCoast+tip;
let minutesWating=45+15;
let isEven=minutesWating%2===0;
console.log("Total bill = "+totalBill);
console.log("Minutes waiting = "+minutesWating);


// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let firstExpression=2+3*4-1;
//before running =2+(3*4)-1  =2+12-1    =13
let secondExpression=(2+3)*(4-1)
// before running code =5*5   =25

console.log("First expression ="+firstExpression);
console.log("Second expression= "+secondExpression);

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if (isPizzaHot && hungerLevel>7){
  console.log("OPEN THE DOOR AND SPRINT")
}
else if (hungerLevel>5 && hungerLevel<7){
  console.log("Walk,you have dignity")
}
else 
  console.log("Order sushi next time")



// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
let hungerExpression =hungerLevel>5;
if(hungerLevel>5){
  console.log("expression evaluates true ");
}



// ==========================================
// 8️⃣ Strings
// ==========================================
let upperFlavor=pizzaFlavor.toUpperCase();
let flavorLength=pizzaFlavor.length;
let hasPepper=pizzaFlavor.includes("pepper");
console.log("Upper flavor : "+upperFlavor);
console.log("Flavor length : "+flavorLength);
console.log("Includes peppers : "+hasPepper);




// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`Order summary:${studentName} ordered a ${pizzaFlavor} pizza , total bill is ${totalBill},and waiting time is ${minutesWating} minutes.`);


// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let topping=["cheese ","olives ","meet "];
let order ={
  "customer":studentName,
"flavor":pizzaFlavor,
"isDeliverd":false,
};

order.isDeliverd=true;
console.log("Toppings: "+topping);
console.log("uodated order :",order);

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
// the calculateTotal  function finds total count of money for order
function calculateTotal (price,tips){
  return price+tips;
}
const calculateArrow =(price,tips)=>price+tips;
console.log("function result ="+calculateTotal(80,10));
console.log(" Arrow function result ="+calculateArrow(80,10));


// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let stops=["Ahmed","Sara","Mona","Tarek"];
for(let i=0;i<stops.length;i++){
  console.log(`Deliver to ${stops[i]}`);
   if(stops[i]==="Ahmed"){
    break;
   }
}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================
  




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
