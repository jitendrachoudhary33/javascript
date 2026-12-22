// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// // syntex ==>
//     class student {
//         constructor(parameters){
//             //  this. == properties set 
//         }
//         method(){
//             console
//         }
//     }

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// class student {
//     constructor(name,age,marks){
//         this.studentName = name;
//         this.studentAge = age;
//         this.studentMarks = marks;
//     }
//     result(){
//         console.log(`Hi I pass the exam.`)
//     }
// }
// let s1 = new student("jitesh",20,204);
// console.log(s1)
// s1.result()

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// class product {
//     constructor(name,price){
//         this.productName = name;
//         this.productPrice = price;
//     }
//     displayDetails(){
//         console.log(`Product name is ${this.productName} and price is ${this.productPrice}`)
//     }
// }
// let p1 = new product("pen",20)
// console.log(p1)
// p1.displayDetails()

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// class book {
//     constructor(name,price){
//         this.name=name;
//         this.price=price;
//     }
//     applyDiscount(){
//         let finalPrice = this.price-this.price*0.1;
//         console.log(`Final price of book is : ${finalPrice}`)
//     }
// }
// let b1 = new book("Time of India",2000);
// console.log(b1)
// b1.applyDiscount()

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~``````

// class bankAccount {
//     constructor(accountHolder,balance){
//         this.accountHolder = accountHolder;
//         this.balance=balance;
//     }
//     deposite(amount){
//         return this.balance+=amount
//     }
//     withdraw(amount){
//         if (this.balance>= amount && this.balance > 0 ){
//             return this.balance-=amount
//         }else{
//             return "No enough amount."
//         }
//     }
//     checkbalance(){
//         return this.balance
//     }
// }
// let a1 = new bankAccount("jitesh",300000)
// console.log(a1)
// console.log((a1.deposite(2000)))


//  ~~~~~~~~~~~~~~  Inherit  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// /// copy of class  

// class student {
//     constructor(name,age){
//         this.studentName = name;
//         this.studentAge = age;
//     }
//     result(){
//         console.log(`Hi I pass the exam.`)
//     }
// }
//  class person extends student{
//  }
// let p1 = new person ("jitesh",20)
// console.log(p1)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~`

// class vehicle {
//     constructor(brand, model){
//         this.brand = brand;
//         this.model = model;
//     }
//     start(){
//         console.log("Vehicle started.")
//     }
// }
// class car extends vehicle{
//     drive(){
//         console.log(`you are able to drive.`)
//     }
// }
// let c1 = new car ("TATA",2025)
// console.log(c1)
// c1.start()
// c1.drive()

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~


// class student {
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     result(){
//         console.log(`Hi I pass the exam.`)
//     }
// }
//  class person extends student{
//     constructor(name,age,collage){
//         super(name,age)
//         this.collage = collage
//     }
//  }
// let p1 = new person ("jitesh",20,"Su")
// console.log(p1)

//// /~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// class person {
//     introduce(){
//         console.log("Hi , i am person.")
//     }
// }
// class student extends person {
//     introduce(){
//         console.log("Hi,i am student")
//     }
// }
// let s1 = new student();
// s1.introduce()

//// /~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// class animal {
//     makeSound(){
//         console.log("some animals make noise")
//     }
// }
// class cat extends animal {
//     makeSound(){
//         console.log("cat --> meowing")
//     }
// }
// class dog extends animal {
//     makeSound(){
//         console.log("Dog --> Barking")
//     }
// }
// let b1 = new dog ()
// b1.makeSound()

////~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// class payment {
//     ProcessPayment(){
//         console.log("Payment is in procesing.")
//     }
// }
// class upi extends payment{
//     ProcessPayment(){
//         super.ProcessPayment()
//         console.log("Payment is done with UPI.")
//     }
// }
// class creditCard extends payment {
//     ProcessPayment(){
//         super.ProcessPayment()
//         console.log("Payment is done with Credit Card.")
//     }
// }
// let p1 = new creditCard()
// p1.ProcessPayment()
// let p2 = new upi()
// p2.ProcessPayment()


////~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// types of inheritance
// a)  Single inheritance 

// class Employee{
//     details(){
//         console.log("hi ,I am employee.")
//     }
// }
// class manager extends Employee{
//     details(){
//         console.log("hi ,I am employee.")
//     }
// }


// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// // b) multilable inheritance ---- 

// class person {
//     info(){
//         console.log("I am a person.")
//     }
// }
// class employee extends person {
//     details(){
//         console.log("I am a employee.")
//     }
// }
// class manager extends employee {
//     introduce(){
//         console.log("I am a manager.")
//     }
// }
// let p1 = new manager()
// p1.details()

// class person {
//     constructor(name,age){
//         this.name = name;
//         this.age = age ;
//     }

// }
// class employee extends person {
//     constructor(employeeID,salary,name,age){
//         super(name,age)
//         this.employeeId = employeeID;
//         this.salary = salary ;
//     }

// }
// class manager extends employee {
//     constructor(name,age,employeeID,salary,teamSize){
//         super(employeeID,salary,name,age)
//         this.teamSize = teamSize;
//     }
//     details(){
//         console.log(`person name is ${this.name} and age is ${this.age} and employee ID is ${this.employeeId} and salary is ${this.salary} and team size is ${this.teamSize}`)
//     }
// }
// let a = new manager("jitesh",20,4130343,200000,24)
// a.details()

// // // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// // 3. Hierarchical Inheritance

// class Person {
//   introduce() {
//     return "Hi, I am Person";
//   }
// }
// class Student extends Person {
//   introduce() {
//     console.log(super.introduce());
//     return "Hi, I am Student";
//   }
// }
// class Faculty extends Person {
//   introduce() {
//     console.log(super.introduce());
//     return "Hi, I am Teacher";
//   }
// }
// let s1 = new Student();
// console.log(s1.introduce());
// let f1 = new Faculty();
// console.log(f1.introduce());

// // // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// class Shape {
//     calculateArea(){
//         console.log("Finding area ")
//     }
// }
// class circle extends Shape {
//     calculateArea(r){
//         super.calculateArea()
//         console.log(`Area of circle is  : ${3.14 * r*r}`)
//     }
// }
// class rectangle extends Shape{
//     calculateArea(l,b){
//         super.calculateArea()
//         console.log(`area of rectangle is : ${l*b}`)
//     }
// }
// let c = new circle()
// c.calculateArea(5)
// let r = new rectangle()
// r.calculateArea(5,4)

// // // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
