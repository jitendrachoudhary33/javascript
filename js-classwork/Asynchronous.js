// /////  synchronous 
///// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// function greet (){
//     console.log("Hello !!")
// }
// function welcome (){
//     console.log("Welcome !!")
// }
// greet()
// welcome()

///// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// console.log("Start")
// let start = Date.now();
// while ( Date.now() - start < 5000){
// }
// console.log("End")

///// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// for (let i=0 ; i<=10000000000 ;i++){
//     // console.log(i)
// }
// console.log("Important")

///// // ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// console.log("Programme started.")
// setTimeout(function(){
//     console.log("Task completed")
// },3000)
// console.log("Programme Ended")


// console.log("A");

// setTimeout(() => {
// console. log("B");
// }, 0);

// console.log("C");

// setTimeout(() => {
// console. log("D");
// }, 1000);

// console.log("E");
// //A -- >C -- >E -- >D -- >B (B -- >D)


// setTimeout(function(){
//     console.log("Detail Recieve.")
// },3000)
// console.log("Student loading detail")

// setTimeout(()=>{
//     console.log("hiii")
// },5000)

//// 2] setintervale()

// setInterval(()=>{
//     console.log("Hello")
// },3000)

// let c=3

// let timer = setInterval(() => {
//     console.log(c)
//     if(c==0){
//         clearInterval(timer)
//     }
//     c--
// },2000);



// let c=1
// let timer = setInterval(() => {
//     console.log(c)
//     if(c==11){
//         clearInterval(timer)
//     }
//     c++
// },2000);

// let promise = new Promise((res, rej) => {
//     let status = true;
//     setTimeout(() => {
//         if (status) {
//             res("Data fetched successfully!")
//         } else {
//             rej("Server Problem")
//         }
//     }, 3000)
// })
// async function hnadlepromise(){
//     let result = await promise;
//     console.log(result)
// }

// function greet(callback){
//     console.log("Hi")
//     callback()
// }
// function aftergreet(){   
//     console.log("byy")
// }
// greet(aftergreet)

function processName (name,callback){
    console.log("Hello", name )
    callback()
}
processName("jitesh",()=>{
    console.log("Welcome")
})




