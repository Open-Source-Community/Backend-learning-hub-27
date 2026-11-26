/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables

let studentName = "Ahmed";
const  pizzaFlavor = "pepperoni" ;
// ==========================================
// 2️⃣ Data Types

let hungerLevel = 10 ;
let isPizzaHot = true ;
let deliveryAddress = "AniShams University";
console.log(`The hunger level : ${hungerLevel} and the type : ${typeof hungerLevel}
Is pizza hot ? ${isPizzaHot} and the type : ${typeof isPizzaHot}
The delivery Address : ${deliveryAddress} and the type : ${ typeof deliveryAddress}`);
// ==========================================
// 3️⃣ Type Conversion & Coercion
let pizzaCost = Number("85") ; // Explicit conversion
let tip = Number("15") ;
let add = pizzaCost + tip + true; // (100 + true)  implicit coercion true =>1
console.log("THE total : " + add);

// ==========================================
// 4️⃣ Basic Operators
let totalBill = pizzaCost + tip ;
let minutesWaiting = 45 + 15 ; 
console.log(`The minutes waiting is ${(minutesWaiting % 2 ) === 0 ? "Even" : "Odd"}`);
// ==========================================
// 5️⃣ Operator Precedence
console.log(2 + 3 * 4 - 1); // * has hightest priority so (3 * 4) = 12 executes frist and as + , - is same precedence so we execute from left to right (2+12)-1 = 13
console.log((2 + 3) * (4 - 1)); //()has hightest precedence so we execute (2 + 3) = 5 then (4 - 1) = 3 then (5 * 3) = 15
// ==========================================
// 6️⃣ If / Else Statements
if(isPizzaHot && hungerLevel > 7)
{
    console.log(" OPEN THE DOOR AND SPRINT");
}
else if(hungerLevel >= 5 && hungerLevel <= 7)
{
    console.log("Walk, you have dignity");
}
else
{
    console.log("Order sushi next time");
}
// ==========================================
// 7️⃣ Statements & Expressions
// - `hungerLevel > 5` is an **boolean expression** (produces a true or false)
// - `if (hungerLevel > 5) { ... }` is a ** Control statement** (performs an action)
// ==========================================
// 8️⃣ Strings
console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));
// ==========================================
// 9️⃣ Template Literals
console.log(`The student name : ${studentName} , The pizza flavor is : ${pizzaFlavor}  , The total bill is : ${totalBill} and minutes waiting : ${minutesWaiting}`);
// ==========================================
// 🔟 Intro to Arrays & Objects
let topping = ["Tomato" , "Peppers" , "Cheese"] ;
let order = 
{
    customer : "Ahmed" ,
    flavor : "pepperoni" ,
    isDelivered : false ,
};
let ispizzaArrived = true ;
if(ispizzaArrived)
{
    order.isDelivered = true ;
}
// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
function calculateTotal(price , tip ) // Regular function
{
    if(price <= 0 || tip < 0 )
    {
        return 0 ;
    }
    return price + tip ;
}
// arrow function
let calculateTotalArrow = (price , tip) =>
{
     if(price <= 0 || tip < 0 )
    {
        return 0 ;
    }
    return price + tip ;
}
console.log("The total (Regular)" + calculateTotal(pizzaCost, tip));
console.log(`The total (Arrow) ${calculateTotalArrow(pizzaCost , tip)}`);
// ==========================================
// 1️⃣2️⃣ Loops
let stops = ["Ahmed" , "Sara" ,"Mona" , "Tarek"];
// stops.forEach((name)=>
// {
//     console.log(`Delivering to ${name} ...`); 
// })
for(let i = 0 ; i < stops.length ; i++)
{
    if(stops[i] === "Ahmed")
    {
        console.log(`Delivering to ${ stops[i] }...`);
        break ;
    }
        
}




// ==========================================
// 1️⃣3️⃣ Comments
/*Multi_line comment */




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
