//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~`````

// var book = function(title,author){
//     this.title=title;
//     this.author=title;
// }
// var book1 = new book("Pride and Prejudice"," Jane Austen")
// var book2 = new book("The Great Gatsby"," F. Scott Fitzgerald")
// console.log(book1)
// console.log(book2)

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~`````

// var product = {
//     name : "vivo t3 pro 5g",
//     colors : ["Orange","Blue"],
//     manufacturer : {
//         name:"vivo",
//         country:"USA"
//     },
//     greet : function() {
//         return "Information updated."
//     }
// }

// console.log(product)
// console.log(product.greet())

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var student = {
//     name: "Kavya",
//     marks:433443,
//     greet: function() {
//         return "Hello, " + this.name;
//     },
//     getStatus: function() {
//         if (this.marks >43443) {
//             return this.name + " is doing great!";
//         }
//         return this.name + " needs more practice.";
//     }
// };
// console.log(student.greet()); 
// console.log(student.getStatus());  

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````


// var person = {
//     firstName:"jitesh",
//     lastName:"choudhary",
//     getFullName:function(){
//         return `Full name is : ${this.firstName+" "+this.lastName}`
//     }
// }
// console.log(person.getFullName())

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var student = {
//     name: "Sneha",
//     age: 18,
//     course: "CSE"
// };
// delete student.age
// console.log(student)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var students = {
//     name : "jitesh",
//     age:20,
//     isAdult : function(){
//         if (this.age>=18){console.log(true)}
//         else{console.log(false)}
//     }
// }

// students.isAdult()

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var student = {
//     name: "Karan",
//     age: 18,
//     course: "CSE"
// };
// for (let key in student){
//     console.log(`${key}:${student[key]}`)
// }

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var product = [
//     {name:"Samsung Galaxy s26",price:125000,discount:"100-90%"},
//     {name:"iphone 17 pro",price:155000,discount:"10%"},
// ]
// for (let i of product){
//     console.log(`Prodect name : ${i.name} and Price : ${i.price}.`)
// }

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var students = [
//     {name : "rahul",marks:80},
//     {name : "rohit",marks:98},
//     {name : "rounak",marks:95},
//     {name : "raj",marks:105}
// ]
// let maximumMarks = -Infinity
// let name = ""
// for (let i of students){
//     if (maximumMarks<i.marks){
//         maximumMarks=i.marks
//         name=i.name
//     }
// }
// console.log(`Highest marks of the student name ${name} and marks is ${maximumMarks}. `)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var students = {
//     name:"jitesh",
//     age:20,
//     course:"python"
// }
// console.log(Object.keys(students))
// console.log(Object.values(students))
// console.log(Object.entries(students))
// console.log("age" in students)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var student = {
//     name:"jitesh",
//     age:20,
//     marks:[85, 92, 88],
//     getAverage : function (){
//         let total = 0
//         for (const i of student.marks){
//             console.log(i)
//             total+=i 
//         }
//         return total/this.marks.length;

//     }
// }

// console.log(student.getAverage())

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// var student = {name:"rohan"}
// delete student.name
// console.log(student)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````


   
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
