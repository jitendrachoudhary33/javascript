// // ###################################################################


// const person = {
//     "first name": "Aryan" ,
//     "last name": "bhandari",
//     age : 25 ,
//     getFullName : function (){
//         return "Full name " + this["first name"] + " " + this["last name"]
//     },
//     isAdult(){
//         // if(this.age>=18){
//         //     return true
//         // }
//         // else{
//         //     return false
//         // }
//         return this.age>=18
//     }
// }
// console.log(person.getFullName())
// console.log(person.isAdult())


// // // //#################################################################

// /////////////////////  for loop //////////////////////////////////////////////////

// const data = {
//     name : "suresh",
//     age : 33 ,
//     course : "CSE"
// }
// for (const key in data){
//     console.log(key,"==>",data[key])
// }

// ////////////////////////////////////////////////////////////////////////////////////////////////////

// const student = {
//     name : "satish" ,
//     age :20,
//     course : " CSE ",
//     "ROLL no." : 43 ,

// }
// let count = 0 ;
// for (const key in student ){
//     console.log(student[key])
//     count++
// }
// console.log(count)

// ////////////////////////////////////////////////////////////////////////////////////////////////////

// const product = {
//     name : " samsung galaxy s26",
//     colors : [
//         "red",
//         "orange",
//         "cobalt violet"

//     ],
//     manufacture : {
//         name : "Samsung Electronics",
//         country : "South koria"
//     },
//     getDetails(){
//         return this.name+ " is manufacutre by " + this.manufacture.name
//     }
// }
// console.log(product.colors[1])
// console.log(product.manufacture.country)
// console.log(product.getDetails())


// ///////////////////////   NESTED OBJECTS    ////////////////////////////////////////////////////////////////

// const student = {
//     name: "Robert",
//     address: {
//         city: "Mumbai",
//         pincode: 400001
//     }
// }
// for (const key in student.address){
//     console.log(student.address[key])
// }

// console.log(student.address.city)

// /////////////////////////

/////////////////////////////////////////////////////

// const company = {
//     name : "Apple",
//     address : {
//         city : "NewYork",
//         "pin code" : 5435435
//     },
//     employees : ["Steve","Sunder"]
// }
// for(const key in company.employees){
//     console.log(company.employees[key])
// }
// console.log(company.address.city,company.employees[0])

////////////////////  ARRAY OF OBJECT  ///////////////////////////////////

// const cart = [
//     {name:"Samsung TV",price:2500},
//     {name:"Redmi Spart",price:2500},
//     {name:"LG Fridge",price:3500}
// ]
// for (const i of cart){
//     console.log(i.name + "==>" + i.price)
// }

////////////////////////////////////////////////////////////////////////////

// const students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 100 },
//     { name: "Amit", marks: 92 }
// ];
// let highestMarks = 0 
// let toppper = ""
// for (const i of students){
//     let studentMarks = i.marks
    
//     if( studentMarks > highestMarks ){
//         highestMarks = i.marks
//         toppper = i.name
//     }

// }
// console.log(toppper)

///////////////////////////////////////////////////////////////////////


// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE"
// };

// console.log("name" in student);       
// console.log("marks" in student);          
// console.log(student.hasOwnProperty("age"))

///////////////////////////////////////////////////////////////////////////////

// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE"
// };
// let keys = Object.keys(student)
// console.log(keys)

// let values = Object.values(student)
// console.log(values)

// let keyValuePair = Object.entries(student)
// console.log(keyValuePair)

// const student = {
//     name: "Ananya",
//     age: 18,
//     course: "CSE",
//     "enrollment No. " : 112458

// };
// console.log(Object.keys(student))
// console.log(Object.values(student))
// console.log(Object.entries(student))


// /////////////////////////////////////////////////////////////////////////////////////////////////////


// const product = {
//     name : "Iphone 18",
//     price : 50000 ,
//     discount : 10 ,
//     calculateFinalPrice : function (){
//         let finalPrice = this.price - (this.price*(this.discount/100))
//         return finalPrice

//     }
// }
// console.log(product.calculateFinalPrice())

// ///////////////////////////////////////////////////////////////////////////////////////////

// const student = {
//     name : "jitesh"
// }
// let key = "name"
// console.log(student[key])


// ///////////////////////////////////////////////////////////////////////////////////////////

// var students = [
//     {name:"jitesh",marks:90},
//     {name:"kabir",marks:80},
//     {name:"Ananya",marks:70}
// ]
// let filteredStudents = [];
// for (let i=0 ; i<students.length ; i++){
//     if (students[i].marks>=85){
//         filteredStudents.push(students[i])
//     }
// }
// console.log(filteredStudents)

////////////////////////////////////////////////////////////////////////////////


// var students = [
//     {name:"jitesh",marks:90},
//     {name:"kabir",marks:80},
//     {name:"Ananya",marks:70}
// ]

// let shorterdarrey1 =  students.sort(function(a,b){
//     return a.name>b.name ? 1:-1;

// })
// console.log(shorterdarrey1)

// let shorterdarrey1 =  students.sort(function(a,b){
//     return a.name - b.name

// })
// console.log(shorterdarrey1)

// let shorterdarrey1 =  students.sort(function(a,b){
//     return a.marks - b.marks
// })
// console.log(shorterdarrey1)

// let shorterdarrey2 =  students.sort(function(a,b){
//     return b.marks - a.marks
// })
// console.log(shorterdarrey2)


////////////////////////////////////////////////////////////////////////////////////////////////////////


let obj1 = {
    apple:"a",
    banana:"b",
    cerry:"c"
}
let obj2={}
for (const key in obj1){
    console.log(key)
    obj2[obj1[key]]=key
}
console.log(obj2)


//////////////////////////////////////////////////////////////////////////////////////////////////////////





