// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////




// //  premetive data type 

// // let a1 = 10 ;
// // let b1 = a1 ;
// // b1 = 15 ;
// // console.log(a1)

// //  non premitive data type  =====>  reference datatype 


// // let a = {   
// //     name : "aryan"

// // }
// // let b = {
// //     name : "aryan"
// // }
// // console.log(a==b)

// // ////////////////////////


// // let a = [1,2,3] ;
// // let b = a ;
// // b[1] = 4 ;
// // console.log(a) 


// // ////////////////////////


// var student1 = {
//     name: "Arvind",
//     age: 18
// };

// var student2 = student1;   // Only the reference is copied
// student2["mobile no."] = 85548578548;
// console.log(student1)
// student2.name = "arvind"
// console.log(student1)


// ///////////////////////////////////////////////

// let product1 = {
//     name : "Car",
//     carname : "TESla"

// }
// let product2 = product1 ;
// product2.price = 52652666;
// console.log(product1)

// // //////////////////////////////////////////////

// var profile = {
//     name: "Chirag",
//     course: "CSE",
//     marks: 90
// };

// var displayData = profile;   // Only reference is copied

// displayData.marks = 95;
// console.log(profile)

// // /////////////////////////////////////////////////

// var a = [10, 20, 30];
// var b = a;

// b.push(40);

// console.log(a); 
// console.log(b); 


// ////////////////////////////////////////////////////////

// let s1 = {
//     name : "gautam",
    
// }
// let s2 = {}
// s2.name = "gaurav"
// console.log(s1)
// console.log(s2)
// ///////////   using spread operator  ////////
// let s2 = {...s1}
// s2.name = "gaurav"
// console.log(s1)
// console.log(s2)

// /////////////////////////////////////////////

// let a = 10 ;
// let b = 20 ;
// b=a
// console.log(a)

// let student = {                        // // Examples 
//     "name": "jitesh " ,
//     age : 20 ,
//     "CLG" : "SU"
// }

// student1 =  student 
// student1["name"] = "jitu"
// console.log(student)

// let arr1 = ["shashi","sahil","suresh"]
// arr2 = arr1
// arr2.push("AKASH")
// console.log(arr1)

// console.log(arr2)
// ///////////////////////////////////////////////

// let a = 10 ;
// b=a
// b = 29 ;
// console.log(a)


// //////////////////////////////////////////////////

// function greet(){
//     let name = "jitesh";

// }
// let name = "nmn"
// greet()
// console.log(name)

// function number(){
//     let a =2
// }
// let a = 30
// number()
// console.log(a)

/////////////////////////////////////////////////////////

// function greet(student){
//     student.name = "jitesh"

// }

// const user = {
//     "name":"jitu"
// }
// console.log(user)
// greet(user)
// console.log(user)

//////////////////////////////////////////////////////////////////////////
// 

// const test = function(nums) {
//     nums[1] = 50;

// }

// let nums = [ 10,20,30,49,50];
// // Object.freeze(nums)
// console.log(nums) 
// test(nums)
// console.log(nums)


////////////////////////////////////////////////////////////////////////////

// let profile1 = {
//     name :"ankit123",
//     age : 13
// }
// let profile2 = {...profile1}
// profile2.name = "ayush123"
// console.log(profile2)
// console.log(profile1)


///////////////////////////////////////////////////////////////////////////////

// let obj1 = {
//     age:20,
// }
// let obj2 = {}
// obj2.age = obj1.age
// obj2.age = 32;
// console.log(obj1)
// console.log(obj2)


/////////////////////////////////////////////////////////////////////////////////


// let arr1 = [10,20,40,50,60,70]
// let arr2 = arr1.slice(0,arr1.length);
// console.log(arr2)
// arr2[4] = 20 ;
// console.log(arr1)
// console.log(arr2)

// let arr1 = [10,20,40,50,60,70]
// let arr2 = [...arr1];
// console.log(arr2)
// arr2[4] = 20 ;
// console.log(arr1)
// console.log(arr2)

// let arr1 = [10,20,40,50,60,70];
// let arr2 = [] ;
// for (let ele of arr1){
//     arr2.push(ele)
// }
// console.log(arr2);
// arr2[4] = 20 ;
// console.log(arr1);
// console.log(arr2);


///////////////////////////////////////////////////////////////////////////

// var me1 = {
//     name:"jitesh",
//     age:20,

// }
// var me2 = me1 ;
// me2.age=21
// console.log(me1)


// /////////////////////////////////////////////////////////////////////////


// var arr1 = [5, 10, 15];
// var arr2 = arr1;
// arr2[0] = 100;

// console.log(arr1)

// ///////////////////////////////////////////////////////////////////////////

// var s1 = {name:"Harsh",marks:85}
// var s2 = {}
// s2.name = s1.name
// s2.marks=s1.marks
// s2.marks=65
// console.log(s2)

// ///////////////////////////////////////////////////////////////////////////////

// var a = { x: 10 };
// var b = a
// console.log(a === b);

// /////////////////////////////////////////////////////////////////////////////

// var stu1 = { name: "Vikam", marks: 90 };
// var stu2 = {};
// stu2.name=stu1.name;
// stu2.age=stu1.age
// stu1.age = 39
// console.log(stu1)

// ////////////////////////////////////////////////////////////////////////////


// var arr1 = [1, 2, 3];
// var arr2 = arr1;

// arr2.push(4);
// console.log(arr1)

// ////////////////////////////////////////////////////////////////////////////










