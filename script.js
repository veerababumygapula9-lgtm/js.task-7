//  API Task - User Names Uppercase

fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {

        let upperCaseUsers = users.map(user => {
            return user.username.toUpperCase();
        });

        console.log(upperCaseUsers);
    })
    .catch(error => {
        console.log("Error:", error);
    });

// API Task - Expensive Products

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        let expensiveProducts = products.filter(product => {
            return product.price > 100;
        });

        console.log(expensiveProducts);
    })
    .catch(error => {
        console.log("Error:", error);
    });

// Date concept Task - Digital Clock

let currentDate = new Date();

let hours = currentDate.getHours();
let minutes = currentDate.getMinutes();
let seconds = currentDate.getSeconds();

console.log(hours + " : " + minutes + " : " + seconds);

// String Concept Task - Username Checker

let userName = "   Naveen Kumar   ";

let finalName = userName.trim().toUpperCase();

let checkName = finalName.includes("KUMAR");

console.log("Final String:", finalName);

console.log("Includes KUMAR:", checkName);

// Array Concept Task - Student Rank System

let marks = [450, 300, 700, 200, 900]

marks.sort((a, b) => (b - a));

let topmarks = marks.slice(0, 3);

console.log("Top 3 marks:", topmarks);