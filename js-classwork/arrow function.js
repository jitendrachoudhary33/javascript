// /////////////////////////////////////////////////////////////////////////////

// /////////////////////////////////////////////////////////////////////

// ////////// FUNCTION DECLERATION ///////////////////

// function greet(){
//     console.log("function decleration !")
// }
// greet()

// // ////////////////////// FUNCTION EXPRESSION  ///////////////////////////////

// var greet = function(){
//     console.log("function expression !")
// }
// greet()

// // //////////////////// ARROW FUNCTION  /////////////////////////////////////

// var greet = () => {
//     console.log("arrow function !")
// }

// greet()

// // /////////////////////////////////////////////////////////////////////////

// var sayHi = (name) => {
//     console.log("Hllo",name)
// }
// sayHi("jitesh")

// var sayHi = name => {
//     console.log("Hllo",name,"||","Arrow function with one parameter.")
// }
// sayHi("jitesh")


// // //////////////////////////////////////////////////////////////////////////

// var delta = () => {console.log("Arrow function without parameter.")}
// delta()

// // //////////////////////////////////////////////////////////////////////////

// var add = (a,b) => {
//     console.log("Multiple parameter with arrow function.")
//     console.log(a+b)
// }
// add(2,4)

// // ///////////////////////////////////////////////////////////////////////////

// var substraction = (a,b) => {return `${a-b},Arrow Function with Return`}
// console.log(substraction(3,5))

// // /////////////////////// IMPLICIT RETURN   /////////////////////////////////

// var greet = () => "Good morning."
// console.log(greet())

// // ///////////////////////////////////////////////////////////////////////////

// var sayHi = name => "Hi " + name
// console.log(sayHi("Kartik"))

// // ///////////////////////////////////////////////////////////////////////////

// var handleAdd = (a,b) => a+b
// console.log(handleAdd(24,3))

// // //////////////////////////////////////////////////////////////////////////

// var findAvg = (a,b,c) => (a + b + c) / 3
// console.log(findAvg(1,2,3))

// // //////////////////////////////////////////////////////////////////////////


// // /////////////////////// IMPLICIT RETURN   /////////////////////////////////

// var greet = () => "Good morning."
// console.log(greet())

// // ///////////////////////////////////////////////////////////////////////////
// const getStudent = () => ({
//     name: "Rahul",
//     age: 20
// });
// console.log(getStudent());

// // //////////////////////////////////////////////////////////////////////////

// var greet = (name="user") => "HELLO " + name
// console.log(greet("JItesh"))

// // //////////////////////////////////////////////////////////////////////////

// var add = (a=0,b=0) => a+b
// console.log(add(2,4))

// // //////////////////////////////////////////////////////////////////////////

// // /////////////   Arrow Functions with Array Methods    ////////////////////

// /////////////////////////////////////////////////////////////////////////////

// // 1.forEach()

// var arr = [1,2,3,4,5];
// arr.forEach((num)=>{
//     console.log(num)
// })

// // //////////////////////////////////////////////////////////////////////////

// var nums = [1,2,3,4,5]
// nums.forEach((num)=>{
//     console.log(num**3)
// })

// // /////////////////////////////////////////////////////////////////////////

// var arr = [1,2,3,4,5,6,7];
// arr.forEach((ele,ind,arr)=>{
//     console.log("the number"+(ind+1)+"is having a square root "+ele**1/2)
// })

// // //////////////////////////////////////////////////////////////////////////

// let price = [100 , 200,300,250];
// price.forEach((e,i,p)=>{
//     p[i]=e-e*0.1
// })
// console.log(price)

// // //////////////////////////////////////////////////////////////////////////

// let colors = ["Red","Yellow","Green"];
// colors.forEach(color=>console.log(color))

// // //////////////////////////////////////////////////////////////////////////

// var nums = [1,2,3,4,5]
// var newNums = nums.forEach((num)=>{
//     return (num**3)
// })
// console.log(newNums)

// // //////////////////////////////////////////////////////////////////////////

// var nums = [4,9,16,25];
// var newNums = nums.map((element,index,nums)=>{
//     return  Math.sqrt(element)  // element**(1/2) 
// })
// console.log(newNums)

// // //////////////////////////////////////////////////////////////////////////

// var nums = [4,9,16,25];
// var newNums = nums.map(element=>Math.sqrt(element) ) // element**(1/2) })
// console.log(newNums)

// // /////////////////////////////////////////////////////////////////////////

// var nums = [4,9,16,25];
// var newNums = nums.map((element)=>{
//     if (element%2==1){
//         return element
//     }else{
//         return "Even"
//     }
// } ) // element**(1/2) })
// console.log(newNums)



// // /////////////////////////////////////////////////////////////////////////

// var students = ["Amit","Rahul","Naman","Daksh"];
// var data = students.map(student => student.toUpperCase())
// console.log(data)

// // /////////////////////////////////////////////////////////////////////////

// var cart = {
//     products:[
//         {name:"Redmi Note 7 pro",price:25000,rating:9.7},
//         {name:"vivo t3 pro ",price:32000,rating:9.7},
//         {name:"galaxy s25",price:75000,rating:9.7},
//         {name:"iphone 17",price:135000 ,rating:9.7}
//     ]
// }
// // cart["products"].forEach((ele)=>{
// //     console.log("The product "+ele["name"] + "has price is " + ele["price"]+"RS")
// // })

// var productsName = cart.products.map(product=>product.name)
// console.log(productsName)

// // /////////////////////////////////////////////////////////////////////////

// ////////////////////////    ////////////////////////////////////////// 
// /////                 FILTER                ////////



// var nums = [4,9,16,25];
// var newNums = nums.filter((element)=>{
//     if (element%2==1){
//         return element
// }
// } ) // element**(1/2) })
// console.log(newNums)

// //////////////////
// ////////////////////////////////////////////////

// var nums = [4,9,16,25];

// // ///////////////////////////////////////////////////////////////////

// var cart = {
//     products:[
//         {name:"Redmi Note 7 pro",price:25000,rating:9.7},
//         {name:"vivo t3 pro ",price:32000,rating:9.7},
//         {name:"galaxy s25",price:75000,rating:9.7},
//         {name:"iphone 17",price:135000 ,rating:9.7}
//     ]
// }
// var output = cart.products.filter(product=>product.price>=30000)
// console.log(output)

// //////////////////////////////////////////////////////////////////

// let prompt = require("prompt-sync")();
// let inp = prompt("Enter numbers : ");
// let arr = inp.split(" ").map(Number)
// console.log(arr)

// ///////////////////////////////////////////////////////////////////
// ////    REDUCE()    ///////////////

// var arr = [1,3,5];
// let sum = arr.reduce((acc,curr)=>{
//     return acc+curr;
// },0)
// console.log(sum)

// ////////////////////////////////////////////////////////////////////

// let marks = [77,66,99,88];
// let maxMarks = marks.reduce((a,c)=>{
//     return c>a ? c : a ;
// },marks[0])
// console.log(maxMarks)

// ///////////////////////////////////////////////////////////////////

// var cart = {
//     products : [
//         {name : "Samsung TV",price:25000,rating:4.4},
//         {name : "REDMI SmartPhone",price:15000,rating:4.9},
//         {name : "LG fridge",price:45000,rating:4.2}
//     ]
// }
// let name = cart.products.reduce((a,c)=>{
//     a.push(c.name)
//     return a
// },[])
// console.log(name)

// //////////////////////////////////////////////////////////////////

// let studentName = "dfgrnbidntrbin";
// let studentNameArr = studentName.split("");
// let st = studentNameArr.reduce((a,c)=>{
//     if (a[c]==undefined){
//         a[c]=1
//     }else{
//         a[c]++
//     }
//     return a
// },{})

// console.log(st)

// ///////////////////////////////////////////////////////////////////

// var arry = [12,43,54,67,76];
// arry.forEach((ele,ind) => {
//     if (ele==67){
//         console.log(ind)
//     }
// })




// const fruits = ["Apple", "Mango","papaya", "Orange"];
// const result = fruits.map((fruit, index, arr) => {
//     return fruit + " - " + index;
// });
// console.log(result);




//  filter()   










const numbers = [10, 20, 30, 40];
const total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);

