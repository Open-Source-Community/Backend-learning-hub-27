/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

/*Ahmed wants a pizza at night with pepperoni flavor and pepper.The delivery guy is lost and the hunger level is high.
Ahmed gave him a tip and an extra pound other than the 85(price).Finally,he is delivering to Ahmed.*/ 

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
let deliveryAddress="Cairo,almokattam";
console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let orderTotal="85";
console.log(Number(orderTotal)+15);
console.log(Number(true)+Number(orderTotal)+15);



// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill=85+15+1
let minutesWaiting=45+15
console.log(minutesWaiting%2);

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let x=2+3*4-1
let y=(2+3)*(4-1)
console.log(x)
console.log(y)
// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if(isPizzaHot && hungerLevel>7){
  console.log("OPEN THE DOOR AND SPRINT");
}
    else if(hungerLevel>4 && hungerLevel<8){
        console.log("Walk,you have dignity");
}
    else{
        console.log("Order sushi next time");
}


// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
console.log(hungerLevel>5);
if (hungerLevel>5)
  console.log("I am very hungry");
//The expression prints a boolean value either true or false,while the condition is checked wether it is true or false and then prints the statement.



// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));


// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`name: ${studentName}\nFlavor: ${pizzaFlavor}\nBill: ${totalBill}\nWaiting time: ${minutesWaiting}minutes`);



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppings=["pepperoni","extra cheese","pepper"];
let order={customer: "Ahmed", flavor: "pepperoni with pepper", isDelivered: false};
order.isDelivered = true;

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
//This is a function to calculate the total bill.
function calculateTotal1(price,tip){
  return price+tip
}
console.log(calculateTotal1(85,15));

const calculateTotal2=(price,tip) => price+tip
console.log(calculateTotal2(85,15));
// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let name=["Ahmed", "Sara", "Mona", "Tarek"]
for(let i=0;i<name.length;i++){
    console.log(`Delivering to ${name[i]}`);
        break;
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
