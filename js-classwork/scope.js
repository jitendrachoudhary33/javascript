// ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// function my_func() {
//     for ( let k = 1 ; k <= 4 ; k++)
//         console.log(k)
        
// }
// my_func()
// console.log(k)

// //////////////////////////////////////

// function my_func() {
//     for ( var k = 1 ; k <= 4 ; k++)
//         console.log(k)
// }
// my_func()


// //////////////////////////////////////


// function my_func() {
//     for ( var k = 1 ; k <= 4 ; k++)
//         console.log(k)
// }
// my_func()


// /////////////////////////////////////


// function forLoop (){
//     for (var i = 1 ; i <=4 ; i++){
//         console.log(i)                                  //  1,2,3,4 
//     }
//     console.log(i)                                    // 5 

// }
// forLoop();
// console.log(i)


// //////////////////////////////


// console.log(x)         ///      undefined bcz hoisting includes var 
// var  x = 10 ;            //  hoistiong = js moves declearation of the code in starting the                           executiononly                       declearation moves not assignment 


// console.log(x)         ///       
// let   x = 10 ;           

///////////////////////////// 

////////////////      scope cherry ///////////////////////

// let x = 5 ;
// function outer(){
//     let y = 10 ;
//     function inner (){
//         let z = 20 ;
//         console.log(x)
//         console.log(y)
//         console.log(z)
//     }
//     inner()
// }
// outer()


//////////////////////////////////////////////

// var institute = "CodingGita";

// function department() {
//     var dept = "CSE";

//     function batchInfo() {
//         var batch = "2025";

//         console.log(batch);     // 2025
//         console.log(dept);      // CSE
//         console.log(institute); // CodingGita
//     }
   
//     batchInfo();
// }

// department();

/////////////////////////////////////////////////

// let c = 300;
// function test(){
//     var c = 400; 
//     console.log(c)
// }
// test ()
// console.log(c)

///////////////////////////////////////////////////////////

// function funcA(){
//     let c = 40; 
//     function funcB(){
//         let d = 60 ;
//         console.log(c)
//         console.log(d)
//     }
//     funcB()
// }
// funcA()

//////////////////////////////////////////////////////////

// var a = 10 ;
// function funcA(){
//     var c = 20 ;
//     function funcB(){
//         console.log(c)
//         console.log(a)
//     }
//     funcB()
// }
// funcA()





