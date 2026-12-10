// Arrays in javascript =>  array is a special type of object used to store an ordered collection of multiple values (elements) in a single variable.

// the technical term for the position of a value inside an array called its index. 

// the index of an array always start from `0`.

// Ques = For the same array var numbers = [10, 20, 30, 40];, what is the index of the number 40?
//         => index 3 

// Ques = Given the array var numbers = [10, 20, 30, 40];, what value is stored at index 2?
//         => value = 30  

// Ques = What are the two ways mentioned in the notes to create an array in JavaScript?
//         => Using square brackets (recommended) 
//         => Using the Array constructor (less common)
// eg. => 
//                     const arry = new Array(30,30,40,40,40)
//                         console.log(arry)
// //   

// const array = new Array (85, 90, 78)
// // console.log(array)

// let color = ["Red","Blue","Orange","Green"]
// console.log(color[3])'

// let color = ["Red","Blue","Orange","Green"]
// color[3] = "Pink"
// console.log(color[3])


// var marks = [80, 75, 90];
// marks[1]=91;
// console.log(marks[1])

// var marks = [80, 75, 90];
// marks[5]=91;
// console.log(marks[5])

// let arr = [];
// console.log(arr.length)


///////////////    TWO TYPE OF LOOPS FOR ARRAY ARE /////////////////////////
// ///////////         for and while loops  /////////

// let arr = [10,30,50]
// let i = 0;
// while (i < arr.length) {
//   console.log(arr[i]); // 1. Array access happens first
//   i++;                 // 2. Increment happens after
// }

// ////////////   LOOPING   ////////////////////

// var students = ["Rohit", "jitesh","Tusar","Lakshya"];
// for(let i = 0 ; i < students.length; i++){
//     console.log(students[i])
// }

// var students = ["Rohit", "jitesh","Tusar","Lakshya"];
// let i = 0 ;
// while(i<students.length){
//     console.log(students[i])
//     i++
// }

// var students = ["Rohit", "jitesh","Tusar","Lakshya"];
// for(const student of students){
//     console.log(student)
// }

// let colors = ["Red","Blue","pink"]
// for (const color of colors) {
//     console.log(color);

// }
// console.log(colors.indexOf("Blue"))


// ######################    7     ########################3

// method is used to add an element at the end of an array is push() mathod.

// example : 
// let arry = [10,20,30,40];
// console.info(arry)
// arry.push(50)
// console.log(arry)


// method is used to add an element at the beginning of an array is pop() mathod. 

// // eg. :
// let  arry = [10,20,30,40];
// console.info(arry)
// arry.unshift(50)
// console.log(arry)

// var nums = [1, 2, 3];
// nums.push(4);
// console.log(a)

// //////////      when we return arry after using push mathod its always return length of the updated arry , ////////////////////////////////////////////


// let nums = [1, 2, 3];
// a = nums.push(4)
// nums.push(4);
// console.log(a)

// ////////////////////////////                        8                     //////////////////////////////////////////////////

// // method removes the last element of an array is .pop() method 

// // method removes the first element of an array is .shift() method.


// let nums = [100, 200, 300, 400, 500];
// nums.pop()
// console.log(nums)

// // when we return arry after using pop() and shift() method it give the element which can we remove by using pop method 

// let nums = [100, 200, 300, 400, 500];
// a=nums.pop()
// // nums.pop()
// console.log(a)

// let nums = [100, 200, 300, 400, 500];
// nums.shift()      // it will remove the first element of list .
// console.log(nums)


//  //////////////////////////////                     9          //////////////////////////////////

// // the indexOf() method return when the searched value is found in the array is the index of particular value .##################

// // indexOf() return when the value is not present in the array is -1 #####################

// let nums = [100, 200, 300, 400, 500];
// console.log(nums.indexOf(545342))

//  const names = ["Jenil", "Mahir", "Arjun"]; 
//  console.log(names.indexOf("Mahir"));

// // it returns 1

// const names = ["Jenil", "Mahir", "Arjun"]; 
// console.log(names.indexOf("Krishna"));

// // it returns -1 

// let studentsName = ["Neha","Priya","Ashi","Palak","Komal",
//     "Priyanshi"
// ]
// console.log(studentsName.indexOf("Priyanshi"))

// #########                            10                  ##########  /// 

// var data = [100,"jitesh",true,null,undefined]
// console.log(data)


// /#################     Data type of each element in arry  ###########
// var data = [100,"jitesh",true,null,undefined]
// // for (let i=0; i<data.length; i++){
//     // console.log(typeof(data[i]))
// // }

// for (const i of data ){
//     console.log(typeof(i))
// }

// ########## ////////////////////////////////      ///////////               11     //////////////////////////////////////              ########
// ////////////////////////////

// let matrix = [
//     [10,20],
//     [30,40],
//     [50,60],
//     [70,80]
// ]
// for (let i=0; i<matrix.length; i++){
//     console.log(matrix[i][1])
// }


// // 

// const marks = [
// [85, 90, 78],
// [70, 75, 80],
// '[88, 82, 95],
//     [60, 65, 70]
// ];
// console.log(marks[2])

// 3*4 print total element 



// const marks = [
//     [85, 90, 78, 50],
//     [70, 75, 80, 30],
//     [88, 82, 95, 20]
// ];
// for(let i=0; i<marks.length; i++){
//     for( let j=0; j<marks.length+1; j++){
//         console.log(marks[i][j])

//     }
// }

// const mat = [
//     [1,2,3],
//     [4,5,6],
//     [6,7,8]
// ]
// mat[1][1] = 0 
// console.log(mat[1][1])

//////////////////////////////////////////////////////////////////////////   12     /////////////////////////////////

// const marks = [
//     [85, 90, 92], // Jenil
//     [70, 75, 80], // Arjun
//     [88, 82, 89]  // Krishna
// ];

// for (let i = 0; i < marks.length; i++) {
//     const studentMarks = marks[i];
//     const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
//     const avg = total / 3;
//     console.log("Student " + (i + 1) + " average: " + avg);
// }

//////////////////////////////    13        /////////////////////////////////////

// const arr = [10, 20, 30];
// console.log(arr[3]);

////////  OUTPUT  ===>  undefined     /////////////////////////


// arr[arr.length] = 10;

// 
// let arr = [10, 20, 30];
// arr.splice(2,1,40)
// console.log(arr)

// /// /// Arrays store an ordered list of values accessed by numeric index (0, 1, 2...), like arr[0].
/// //// Objects store an unordered collection of key-value pairs accessed by named keys (strings or symbols), like obj.name or obj["name"]. 


//////////////////////////////// ////////////       14 ////////////////////////

// const numbers = [12, 7, 18, 25, 4, 9, 30];
// for (const number of numbers){
//     if (number % 2 ==0 ){
//         console.log(number)
// }

// }

// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
// for (let i = cities.length-1 ; i >= 0 ; i--){
//     console.log(cities[i])
// }
// for (const city of cities){
//     console.log(city)
// }

// const scores = [12, 45, 7, 89, 23];
// let largestScore = 0 
// //let secondHighest =  -Infinity
// for (const num of scores){
//     if (largestScore < num){
//         largestScore = num 
//     }
// }
// console.log(largestScore)

// const scores = [12, 45,90,7, 89, 23,54,70];
// let largestScore = -Infinity 
// let secondHighest =  -Infinity
// for (const num of scores){
//     if(largestScore < num){
//         secondHighest = largestScore
//         largestScore = num

//     }else if (num > secondHighest && num!= largestScore){
//         secondHighest = num 
//     }
// }
// console.log(secondHighest)


// const colors = ["Red", "Blue", "Green", "Yellow"];
// colors.push("purple")
// colors.unshift("Black")
// console.log(colors)

// const matrix = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];
// let sum = 0 ;
// for (const arr of matrix){
//     for (const ele of arr){
//         sum+=ele;

//     }
// }
// console.log(sum)


// const marks = [45, 67, 89, 32, 76, 91, 54];
// let count = 0 ;
// for (const mark of marks){
//     if (mark > 50 ){
//         count++
//     }
// }
// console.log(count)


// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// for (let i=0 ; i<matrix.length ; i++){
//     for (let j=0; j<matrix[i].length ; j++){
//         if (i==j){
//             console.log(matrix[i][j])
//         }
//     }
// }

////////////////////////////////////////     16        ///////////////////////

// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];

// for (const [product, price, quantity] of cart) {
//     let itemTotal = price * quantity;

//     console.log(`Product: ${product}`);
//     console.log(`Price: ${price}`);
//     console.log(`Quantity: ${quantity}`);
//     console.log(`Item Total: ${itemTotal}`);
//     console.log("-------------------");
// }



// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];

// for (let j = 0; j < cart.length; j++) {
//     let product = cart[j][0];
//     let price = cart[j][1];
//     let quantity = cart[j][2];

//     let itemTotal = price * quantity;
//    console.log(`Product: ${product}`);
//     console.log(`Price: ${price}`);
//     console.log(`Quantity: ${quantity}`);
//     console.log(`Item Total: ${itemTotal}`);
//     console.log("-------------------");
// }

//////////////////////////////////////////

// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];
// let sum = 0 ;
// for (let i=0 ; i<cart.length ; i++){
//     let totalPriceOfEach = cart[i][2] * cart[i][1] ;
//     sum += totalPriceOfEach

// }
// console.log(sum)

//////////////////////////////////////      16            //////////////////////

// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];

// for (let i=0 ; i<attendance.length; i++){
//     let totalPresnt = 0 ;
//     let totalAbsent = 0 ;
//     console.log(attendance[i][0])  
//     for (let j=0 ; j<attendance[i][1].length ; j++){
//         // console.log(attendance[i][1])
//         if(attendance[i][1][j]==="P"){
//             totalPresnt++
//         }else if (attendance[i][1][j]){
//             totalAbsent++
//         }
//     }
// console.log(`Total Absent : ${totalAbsent}`)
// console.log(`Total Present : ${totalPresnt}`)


// }


// //////////// /////////////   ///   17   //////////////////////////////////

//  // Question = 1 


// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];
// let bag = ""
// for (let i=0 ; i<matrix[0].length ; i++){
//         // console.log(matrix[0][i])
//         bag += matrix[0][i] + " "
        
// }
// console.log(bag)

// // Question = 2 

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];
// let bag = ""
// for ( let i=0 ; i<matrix.length ; i++){
//     // console.log(matrix[i][1])
//     bag += (matrix[i][1]) +" "
// }
// console.log(bag)

// // Question = 3 

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];
// for (let i=0 ; i<matrix.length ; i++){
//     for (let j=0 ; j<matrix.length; j++){
//         if (i == j){
//             console.log(matrix[i][j])
//         }
//     }
// }

// // Question = 4 

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];
// for (let i=matrix.length-1 ; i>=0 ; i--){
//     for (let j=matrix.length ; j>=0; j--){
//       if(i+j == matrix[0].length-1 ){
//         console.log(matrix[i][j])
//       }
//     }
// }

// // Question = 5 

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];
// let bag = ""
// for ( let i=0 ; i<matrix.length ; i++){
//     // console.log(matrix[i][1])
//     bag += (matrix[i][0]) +" "
// }
// console.log(bag)

// // Question = 7 

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];
// let n = matrix.length;
// for (let j = 0; j < n; j++) {
//     console.log(matrix[0][j]);
// }
// for (let i = 1; i < n; i++) {
//     console.log(matrix[i][n - 1]);
// }
// for (let j = n - 2; j >= 0; j--) {
//     console.log(matrix[n - 1][j]);
// }
// for (let i = n - 2; i > 0; i--) {
//     console.log(matrix[i][0]);
// }

// // Question = 8 

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];
// for (let i=matrix.length-1 ; i>=0 ; i--){
//     for (let j=matrix.length[i]-1 ; j>=0 ; j--)
//         console.log(matrix[i][j])
// }

