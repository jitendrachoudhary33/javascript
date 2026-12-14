/////////////////////////////////////////////////////////

// console.log("Hello"     // Missing closing )
// var x = ;               // Missing value
// if (true {              // Missing closing )

// if (true){
//     let name = "jitesh"
// }
// console.log(name)


/////////////////////////////////////////////////////////

// syntex => 

//     try {

//     }catch(err){

//     }


// console.log("hello")
// try{
//     console.log(a)

// }catch(err){
//     console.log(err.name)
//     console.log(err.massage)
//     // console.log("FFFFFFF")
// }
// console.log("ihi00")

// ///////////////////////////////////////////////////////////////////////

// try{
//     let profile = null ;
// console.log(profile.username)
// }catch(err){
//     console.log(err.name,err.message)
// }

////////////////////////////////////////////////////////////////////////////

// try{
//     console.log(a)
// }catch(err){
//     console.log(err.message)
// }
// console.log("All Done !!")


// ///////////////////////////////////////////////////////////////////////////

//   THROW ERROR ===> CREATE YOUR OWN ERROR 

// ////////////////////////////////////////////////////////////////////////////

// let a = 20 ;
// let b = 0;
// try {
//     if (b==0){
//         // throw "can't divide any number by Zero."
//         throw{message: "can't divide any number by Zero.",code:444}
//     }   
// console.log(a/b)
// }catch(err){
//     console.log(err)
//     console.log(err.message,err.code)
// }

// ///////////////////////////////////////////////////////////////////////////
  //\\
 //__\\
//~~~~\\

// //////////////////////////////////////////////////////////////////////////


// let num = prompt("Enter a number : ");
// let num = 10 ;
// try{
//   if(isNaN(num)){
//     throw{err_code : 402 , message : "Take a valid input (number)!"}
//   }
//   console.log("User took a valid number",num);
  
// }catch(error){
//   console.log(error.err_code)
//   console.log(error.message)
// }

///////////////////////////////////////////////////////////////////////////////

// let prompt = require("prompt-sync")();
// let a = +prompt("Enter first number : ");
// let b = +prompt("Enter second number : ");
// try{
//   if(typeof a!='number' || typeof b!='number'){
//     throw{message:"ERROR : Both operands should be number!",code:5050}
//   }
//   console.log(a+b)
// }catch(err){
//   console.log(err.message)
//   console.log(err.code)
// }

// ///////////////////////////////////////////////////////////////////

// console.log("Start");
// try{
//   let username = "abhi1234";
//   console.log(username)
// }catch(err){
//   console.log(err.message)
// }finally{
//   console.log("Task completed !!")
// }
// console.log("END")


// /////////////////////////////////////////////////////

// function test (){
//     // console.log("Start");
// try{
//   let username = "abhi1234";
//   return username
// }catch(err){
//   return err.message
// }finally{
//   return "Task completed !!"
// }
// console.log("END")

// }
// console.log(test())

// ////////////////////////////////////////////////////////////////////


// let num = 10;
// let den = 0;
// try{
//     try {
//     if (den == 0) {
//         throw "Can not divide a numerator by zero";
//     }
//     console.log(num / den);
// } catch (err) {
//     throw err;
// } finally {
//     console.log("Task completed!");
// }
// }catch(err){
//     console.log(err.message)
// }

// console.log("End");


// //////////////////////////////////////////////////////////






