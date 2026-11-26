//  SESSION 1 - HANDS-ON PRACTICE
// Complete all exercises below to practice what you learned!
// Uncomment each section when you're ready to work on it.

console.log(" Welcome to Session 1 Practice!\n");

// 1. VARIABLES & DATA TYPES

console.log("--- 1. Variables & Data Types ---\n");

// TODO 1.1: Declare a variable called 'studentName' with YOUR name

// TODO 1.2: Declare a constant called 'birthYear' with your birth year


// TODO 1.3: Calculate your age and store it in a variable called 'age'
// const currentYear = 2025;


// TODO 1.4: Create a boolean variable 'isStudent' and set it to true

// TODO 1.5: Print all variables and their types

let StudentName = "ali" ;
const brithYear = 2006 ;
const CurrentYear = 2026 ;
let age = CurrentYear - brithYear ;
let IsStudent = true ;

console.log("Name :", StudentName , "- Type :",typeof StudentName );
console.log("Birth Year :",brithYear , "- Type :", typeof brithYear );
console.log("Age :", age, "- Type :", typeof age );
console.log("Is Student :",IsStudent , "- Type :", typeof IsStudent );

// 2. BASIC OPERATORS

console.log("\n--- 2. Basic Operators ---\n");

// TODO 2.1: Perform basic arithmetic
let num1 = 20;
let num2 = 5;

let sum = num1 + num2 ;
let difference = num1 - num2 ;
let product = num1 * num2 ;
let quotient = num1 / num2 ;
let remainder = num1 % num2 ;

console.log("Sum:", sum);
console.log("Difference:", difference);
console.log("Product:", product);
console.log("Quotient:", quotient);
console.log("Remainder:", remainder);


// CHALLENGE 2.1: Calculate the area of a circle (πr²)
let radius = 7;
const PI = 3.14159;
let area = PI * radius * radius ; // PI * radius ** 2 (** means exponentiation)
console.log("Circle area:", area);

// 3. IF/ELSE STATEMENTS

console.log("\n--- 3. If/Else Statements ---\n");

// TODO 3.1: Check if a number is positive, negative, or zero
    let number = -5;
    if (number > 0) 
    {
    console.log("Positive");
    } else if (number < 0) 
    {
     console.log("Negative");
     } else 
    {
     console.log("Zero");
    }

// CHALLENGE 3.1: Grade classification system
// A: 90+, B: 80-89, C: 70-79, D: 60-69, F: <60
let examScore = 85;
if (examScore <= 100 && examScore >= 90) 
{
    console.log("A");
} 
else if (examScore >= 80 && examScore < 90) 
{
    console.log("B");
} 
else if (examScore < 80 && examScore >= 70) 
{
    console.log("C");
} 
else if (examScore < 70 && examScore >= 60) 
{
    console.log("D");
} 
else 
{
    console.log("F");
}


// 4. TYPE CONVERSION & COERCION

console.log("\n--- 4. Type Conversion & Coercion ---\n");

// TODO 4.1: Convert strings to numbers
let strNum1 = "25";
let strNum2 = "10";
let convertedSum = Number(strNum1) + Number(strNum2) ;
console.log("Converted sum:", convertedSum);

// TODO 4.2: See type coercion in action
console.log("5" + 5);     // What happens? // Your Answer = 55 
console.log("10" - 5);    // What happens? // Your Answer = 5 as js implict convert the string to number "10ss"js can not convert it NaN
console.log("10" * "2");  // What happens? // Your Answer = 20

// CHALLENGE 4.1: Fix this calculation bug
let userInput1 = "100";
let userInput2 = "50";
// let total = userInput1 + userInput2; // This gives "10050" instead of 150
//Fix it:
let correctTotal = Number(userInput1) + Number(userInput2) ;
console.log("Correct total:", correctTotal);


// 5. BOOLEAN LOGIC & OPERATORS

console.log("\n--- 5. Boolean Logic & Operators ---\n");

// TODO 5.1: Compare with == vs ===
console.log(10 == "10");   // What's the output? true
console.log(10 === "10");  // What's the output? false
console.log(10 != "10");   // What's the output? false
console.log(10 !== "10");  // What's the output? true


// 6. STRINGS & STRING METHODS

console.log("\n--- 6. Strings & String Methods ---\n");

// TODO 6.1: Basic string methods
let message = "  Hello Backend World!  ";
console.log("Original:",message );
console.log("Uppercase:",message.toUpperCase() );
console.log("Lowercase:", message.toLowerCase());
console.log("Trimmed:",message.trim() ); // trim not change the original string , it return new string
console.log("Character at index 2 : ",message.charAt(2) );

// TODO 6.2: String searching
let text = "JavaScript is awesome, JavaScript is fun!";
console.log("Includes 'awesome':", text.includes("awesome"));
console.log("Index of 'JavaScript':",text.indexOf("JavaScript") );
console.log("Last index of 'JavaScript':", text.lastIndexOf("JavaScript") );

// TODO 6.3: String extraction
let fullName = "John Doe Smith";
let firstName = fullName.slice(0 ,4 );
let lastName = fullName.slice(9);
console.log("First name:", firstName);
console.log("Last name:", lastName);

// TODO 6.4: String replacement
let sentence = "I love Python. Python is great!";
let newSentence = sentence.replace("Python" ,"JS"); // change frist apperance of python replaceAll change all apperance
console.log("New sentence:", newSentence);

// CHALLENGE 6.1: Extract file extension (like in the session)
let filename = "document.pdf";
// Method 1: Using slice
let extension1 = filename.slice(8) ;

// Method 2: Using split (more generic)
let parts = filename.split(".");
let extension2 = parts[1]; // OR parts[parts.length - 1] as if There is more than one dot
// OR filename.slice(filename.lastIndexOf(".")+1);

console.log("Extension 2:", extension2);
console.log("Extension 1:", extension1);

// CHALLENGE 6.2: Create a username from email
let email = "john.doe@example.com";
// Extract everything before @ and convert to lowercase
let username = email.slice(0,8); // not generic 
// OR email.split("@")[0].toLowerCase()
// OR email.slice(0 , email.indexOf("@")).toLowerCase()
console.log("Username:", username);


// 7. TEMPLATE LITERALS

console.log("\n--- 7. Template Literals ---\n");

// TODO 7.1: Use template literals
let personName = "Alice";
let personAge = 25;
let personCity = "Cairo";

// Old way:
// console.log("Name: " + personName + ", Age: " + personAge + ", City: " + personCity);

// New way with template literals:
let info = `Name : ${personName} , Age : ${personAge} , City : ${personCity}`;
console.log(info);


// CHALLENGE 7.1: Create a formatted receipt
let itemName = "Laptop";
let price = 15000;
let quantity = 2;
let total = price * quantity;
let receipt = `ItemName : ${itemName} 
Price : ${price}
Quantity : ${quantity}
Total : ${total}`;
console.log(receipt);


// 8. FUNCTIONS

console.log("\n--- 8. Functions ---\n");

// TODO 8.1: Create a greeting function
function greet(name) 
{
    return `Hello ${name} !!`;
}
console.log(greet("Ahmed"));

// TODO 8.2: Create a function that adds two numbers
function add(a, b) 
{
    return a+b ;
}
 console.log("5 + 3 =", add(5, 3));

// TODO 8.3: Create an arrow function for multiplication
const multiply = (a , b) => a * b;
console.log("4 * 7 =", multiply(4, 7));

// TODO 8.4: Arrow function with implicit return
const square =(a) => a * a ;
console.log("Square of 6:", square(6));

// CHALLENGE 8.1: Create a function to calculate BMI
// BMI = weight(kg) / (height(m))²
function calculateBMI(weight, height) 
{
    if(height <= 0 )
    {
        return "Invalid height";
    }
    return (weight) / (height * height) ; // weight / (height ** 2)
  
}
console.log("BMI:", calculateBMI(70, 1.75));

// CHALLENGE 8.2: Convert function to arrow function
// function isEven(num) {
//   return num % 2 === 0;
// }
// Convert this to arrow function:
const isEvenArrow = (num) => (num % 2) === 0 ;
console.log(isEvenArrow(5));//false


// 9. ARRAYS

console.log("\n--- 9. Arrays ---\n");

// TODO 9.1: Create and manipulate arrays
let fruits = ["Apple", "Banana", "Orange"];
console.log("Fruits:", fruits );
console.log("First fruit:",fruits[0] );
console.log("Last fruit:", fruits[fruits.length - 1]);
console.log("Number of fruits:",fruits.length );

// TODO 9.2: Modify arrays
fruits.push("Mango");        // Add to end
fruits.unshift("Strawberry"); // Add to beginning
console.log("After adding:", fruits);

// TODO 9.3: Remove from arrays
fruits.pop();    // Remove from end
fruits.shift();  // Remove from beginning
console.log("After removing:", fruits);

// CHALLENGE 9.1: Find and display even numbers from an array
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = numbers .filter((num)=> (num%2) === 0); // filter return new array cantains elements that achieved the condition
// Loop through and push even numbers to evenNumbers array
console.log("Even numbers:", evenNumbers);


// 10. OBJECTS

console.log("\n--- 10. Objects ---\n");

// TODO 10.1: Create an object (name, age, major, gpa)
let student = 
{
    name :"ali" ,
    age : 20 ,
    major : "CS",
    GPA : 3.4 ,
};

console.log("Student:", student);
console.log("Name:", student.name);
console.log("GPA:", student.GPA);

// TODO 10.2: Modify object properties
student.name = "ahmed";
student.age = 25 ;
console.log("Updated student:", student);

// CHALLENGE 10.1: Create a book object with title, author, pages, isRead
// Add a method that returns a summary string
let book = {
  title: "Clean Code",
  author: "Robert Martin",
  pages: 464,
  isRead: true,
  getSummary()  // declaration function we can not use arrow function with this
    {
        return `The book title : ${this.title} and the author is : ${this.author} , The no.of pages : ${this.pages} `;
    }

};
console.log(book.getSummary());


// 11. LOOPS

console.log("\n--- 11. Loops ---\n");

// TODO 11.1: For loop - count from 1 to 5
for (let i = 1; i <= 5; i++) 
{
  console.log(i);
  
}

// TODO 11.2: Loop through an array
let colors = ["Red", "Green", "Blue", "Yellow"];
colors.forEach((element)=>console.log(element));


// TODO 11.3: While loop - count down from 5
let countdown = 5;
while (countdown > 0) 
{
    console.log(countdown);
    countdown -- ;
}
console.log("Blast off! 🚀");

// CHALLENGE 11.1: Sum all numbers from 1 to 100
 let sumation = 0;
 for(let i = 1 ; i <= 100 ; i++)
 {
    sumation += i ;
 }

 console.log("Sum of 1 to 100:", sumation);

// CHALLENGE 11.2: FizzBuzz!
// Print numbers 1-20, but:
// - If divisible by 3, print "Fizz"
// - If divisible by 5, print "Buzz"
// - If divisible by both, print "FizzBuzz"

for(let i = 1 ; i <= 20 ; i++)
{
    if((i % 3 === 0 )&& (i % 5 === 0))
    {
        console.log("FizzBuzz");
        
    }
    else if(i % 3 === 0)
    {
        console.log("Fizz");
        
    }
    else if(i % 5 === 0)
    {
        console.log("Buzz");
        
    }
    else
    {
        console.log(i);
        
    }
 
}



// 🎯 FINAL MEGA CHALLENGE

console.log("\n--- 🏆 FINAL MEGA CHALLENGE ---\n");

/*
Create a simple Student Management System:

1. Create an array of student objects with: name, age, grade
2. Create functions to:
   - Add a new student
   - Calculate average grade
   - Find top student
   - Display all students

3. Use template literals for nice formatting
4. Use loops to process the data
5. Use conditionals for logic

Example structure:
*/

let students = 
[
    {
        name : "Ali" ,
        age : 20 ,
        grade : 95 
    } ,
    {
        name : "Ahmed" ,
        age : 25,
        grade : 90 
    },

    {
        name : "mona" ,
        age : 30,
        grade : 100 
    }


];

function addStudent(name, age, grade) 
{
    students.push({name , age , grade}); // Object property shorthand
    /*
    This is shorthand to 
    {
    name : name ,
    age : age ,
    grade : grade
    }
    This is valid as the variable name is same as the property name 
    */
}

function calculateAverageGrade() 
{
    // If there is an empty array 
    if(students.length === 0)
    {
        return 0 ;
    }
    let sumGrade = 0 ;
    students .forEach((std)=>
    {
        sumGrade += std.grade ;

    });
    return sumGrade / students.length ;
}

function findTopStudent() 
{
    // If the students array is empty
    if(students.length === 0)
    {
        return null ;
    }
    let maxGrade = students[0].grade ;
    let topStudent = students [0] ;
    students.forEach((std)=>
    {
        if(std.grade > maxGrade)
        {
            maxGrade = std.grade ;
            topStudent = std ;
        }
    });
    return topStudent ;
}

function displayAllStudents() 
{
    students.forEach((std)=>
    {
        console.log(`Student name : ${std.name} and Age : ${std.age} and Grade : ${std.grade}`) ;
    })
 
}

// Test your functions:
addStudent("Nour", 22, 95);
console.log("Average grade:", calculateAverageGrade());
console.log("Top student:", findTopStudent());
displayAllStudents();


// 🎉 CONGRATULATIONS!

console.log("\n🎉 Great job completing the practice exercises!");
console.log("Keep practicing and experimenting with the code!");
console.log("Remember: The more you code, the better you get! 💪\n");

// 📝 NOTES & REMINDERS

/*
TIPS FOR SUCCESS:
1. Uncomment each section one at a time
2. Try to solve without looking at solutions first
3. Experiment! Change values and see what happens
4. Use console.log() liberally to debug
5. If stuck, review the README.md or ask on Discord
6. searching is valid

COMMON MISTAKES TO AVOID:
- Forgetting semicolons (not required but good practice)
- Confusing = (assignment) with == or === (comparison)
- Using var instead of let/const
- Not checking data types when debugging

KEYBOARD SHORTCUTS:
- Ctrl/Cmd + / : Comment/uncomment line
- Ctrl/Cmd + S : Save file
- Node filename.js : Run your code

HOW TO RUN THIS FILE:
1. Open terminal in the file's directory
2. Type: node HandsOn.js
3. Press Enter

Good luck! 🚀

*/