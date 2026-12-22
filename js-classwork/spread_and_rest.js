// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var a = [ 1, 2, 3 ];
// var b = [...a]
// console.log(b)
// console.log(a==b)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// // MERGE ARRAY

// var studentA = ["Rahul","Roni"];
// var studentB = ["Aryan","suresh"];
// var topics = [...studentB , ...studentA]
// console.log(topics)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var nums = [1,3,5,6,7];
// nums = [1,2,...nums,9,8]
// console.log(nums)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var studentName = "Jitesh";
// var lettersArr = [...studentName]
// console.log(lettersArr)
// console.log(studentName.split(""))

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// /////////////    WITH  OBJECTS     //////////////////////////////////////

// var student = { name: "Arjun", age: 18 };
// var newStudent = { ...student };
// console.log(newStudent)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var info = { name: "Mahir" };
// var marks = { html: 90, css: 88 };
// var students = { ...info, ...marks };
// console.log(students)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var student = { name: "Jenil", age: 19 };
// var updated = { ...student, age: 20, branch: "CSE",pin:123321 };
// console.log(student,updated)


// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var studentMarks=(m1=0,m2=0,m3=0)=>{
//     console.log(m1,m2,m3)

// }
// var marks = [90,98,89];
// studentMarks(...marks)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var numbers = [56,32,3232];
// console.log((Math.min(...numbers)))

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// /////////////////////  REST OPRATOR ///////////////////////

// var nums = [1,2,3,4,5];
// var [m1,m2,m3,...left]=nums
// console.log(m1,m2,m3,left)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var student = {
//   name: "Krishna",
//   age: 18,
//   branch: "CSE",
//   city: "Ahmedabad"
// };
// var {name , ...details} = student;
// console.log(details)

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var greetingStudents=(...nums)=>{
//     console.log(nums)
//     console.log(`Welcome : ${nums}`)
// }
// greetingStudents("jitesh","shashi")

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var maxNumber=(...nums)=>{
//     return Math.max(...nums)
// }
// console.log(maxNumber(58,4,85))

// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var num = 12345678483838+"";
// console.log()


////// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//     ///   ENHANCE OBJECT LITERALS     ////
/// /////////  Property Shorthand

// var name = "jitesh";
// var age = 19 ;
// var students = {
//     name,
//     age
// }
// console.log(name, age )

////// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var students = {
//     greet() {
//         return "Hello !!"
//     }
// }
// console.log(students.greet())

// /////~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var name = "jitesh";
// var age = 19 ;
// var address = "Kalol, Gandinagar"

// var students = {name,age , city:address.split(",")[1]}
// console.log(students)

/////// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// ////////////////      COMPUTED PROPERTY NAMES    ////////////////////
// /////////   USING VARIABLE      ///////////

// var key1 = "age";
// var students = {
//     name : "jitesh",
//     [key1] : 20
// }
// console.log(students)

/////// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
///////////////    Using Expresssion   ////////////

// var i = 1 ;
// var menu = {
//     ["menu"+"_"+i] : "Pizza",
//     ["menu"+"_"+(i+1)] : "Burger",
//     ["menu"+"_"+(i+2)] : "Puff"

// }
// console.log(menu)

// /////~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
//////////   Using Function Return Value:

// function getKey() {
//   return "status";
// }
// const order = {
//   id: 101,
//   [getKey()]: "Delivered"
// };
// console.log(order.status); 

/////// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var getName =()=>{
//     return "age";

// }
// var students = {name:"jitesh",
//     [getName()]:20

// }
// console.log(students)


/////// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// const name = "Arjun";
// const age = 19;
// const subject = "Maths";
// const student = {
//   name,                // Property shorthand
//   age,
//   [subject]: 90,       // Computed property
//   greet() {            // Method shorthand
//     console.log(`Hi, I am ${this.name}`);
//   }
// };
// student.greet(); // Hi, I am Arjun

// ///~~~~~~~~~~~~~~~~~~~``````````~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// function createProfile(name,age,city){
//     return {name,age,city}
// }
// console.log(createProfile("jitesh",20,"kalol"))

// //////////   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// function sendResponse(status, data) {
//   return {
//     status,
//     data,
//     timestamp: Date()
//   };
// }
// console.log(sendResponse("btech","jitesh"))

// ////~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

   // /// /// //// // //// /// /// /// /// /// // // /// // // // /// // /// /// / // // // // // / /// / // / /








