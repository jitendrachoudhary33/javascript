// // ///////////////////////////////////////////////////////////

// const colors = ["Red" , "Blue" , "Green" , "Yellow"];
// console.log(colors[colors.length-1])

// // ///////////////////////////////////////////////////////////////

// let hobbies = new Array("Running","Singing","Cycling");
// console.log(hobbies)

// // //////////////////////////////////////////////////////////////

// let trafficLights = new Array ("Red","Blue","Green")
// console.log(trafficLights)

// /////////////////////////////////////////////////////////

// let cities = new Array("Ahemdabad", "surat", "jaipur","Alwar","jaisalmer")
// console.log(cities[0])
// console.log(cities[3])

// /////////////////////////////////////////////////////////////////

//////////////////\\\\\\\\\\\\\\\\\\\\

// let arr = [1,2,3,4,5,6,7];
// // let sliceArr = arr.slice(1,3)
// console.log(arr.slice(1,5))

//    ADDITON OF ARRAYS ////////

// let nums = [2,3,4,5,6,7];
// // newnums = nums.push(9);
// nums.push(3,4)
// // console.log(newnums)
// console.log(nums.sort())

// //////////////////////////////////////////////////////////////

// let nums = [1,2,3,4,,5];
// nums.unshift(9);
// console.log(nums)

// //////////////////////////////////////////////////////////////
//  INDEX OF //
////////////////////////////////////////////////////////////////////

// let namee = ["jitesh","Aryan", "Neel",] ;
// console.log(namee.indexOf("Neel"))

/////////////////////////////////////////////////////////////

// let nums = ["a",2,3,4,,"c"];
// nums.pop();
// nums.shift()
// console.log(nums)
// console.log(nums.pop())

// ///////////////////////////////////////////////////////////////////////////
//   SPLICE MATHOD  // 
// ///////////////////////////////////////////////////////////////////////////

// let nums = [1,2,3,5,6,7,8]
// nums.splice(3,0,4)
// console.log(nums)

// //////////////////////////////////////////////////////////

// let name = ["jenil","jitesh","aryan","neel+","atul"];
// name.splice(2,0,"nmn")
// console.log(name)

// ///////////////////////////////////////////////////////////////////////////
// .join //

// let name = ["jenil","jitesh","aryan","neel+","atul"];
// newstr = name.join("---")
// console.log(newstr)

// ///////////////////////////////////////////////////////////////////////////
// TOSTRING //

// let name = ["jenil","jitesh","aryan","neel+","atul"];
// newstr = name.toString()
// console.log(newstr)


// /////////////////////////////////////////////

// let matrix = [
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ];
// console.log(matrix[1][2]);

// ////////////////////////////////////

// let matrix = [
//     [1,2],
//     [4,5],
//     [7,8]
// ];
// // console.log(matrix[0]);
// // for(let i = 0 ; i < matrix[0].length;i++){
// //     console.log(matrix[0][i])
// // }

// for (const row1 of matrix[0]){
//     console.log(row1)
// }

// /////////////////////////////////////

// let mat = [
//     [10,20,30],
//     [40,50,60],
//     [70,80,90]
// ];
// let res = ""
// for (let i = 0 ; i<mat.length ; i++){
//     for (j=0 ; j<mat[i].length; j++){
//         res += mat[i][j] + "  "
        
//     }
// }
// console.log(res)

// /////******************/////////*****************///////// /****************************************************************////////////////////////////
// *************************************************************************************************


// const codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];

// for (let i=0 ; i < codingGitaStudents.length;i++){
//     let name = codingGitaStudents[i][0]
//     let marks = codingGitaStudents[i][1]
    
//     // console.log(total)
//     // console.log(marks)
//     let total = 0;
//     for (let j=0; j<codingGitaStudents.length; j++){
//         total += marks[j]
//         average = total/3 ;

//         // console.log(name)
//         // console.log(marks[j])
//         // console.log(codingGitaStudents[i])
//     }
//     // console.log(codingGitaStudents[0][i])
// console.log(`Student Name = ${name}`)
// console.log(`Marks of three subjects  = ${marks}`) 
// console.log(`Total Marks = ${total}`) 
// console.log(`Average = ${average}`)
// }

// var arry = [10,20,30];
// console.log(arry.unshift(-5,-40))
// console.log(arry)

// var arry = [10,20,30];
// console.log(arry.shift())
// console.log(arry)


// /////////////////////////////////////     short ///////////////////

// const arr = [3,2,4,9,10];
// arr.sort(function(a,b){return a+b})
// console.log(arr)


var arr = [20,10,3,2,4,9];
arr.sort();
console.log(arr)

////////////////////////       join()       //////////////////////////////

var nums = [10,20,30,40];
var s = nums.join("⭐");
console.log(s);

// //////////////////////////////////////////////       concat()            //////////////////////

var arr1 = [1, 2];
var arr2 = [3, 4];
var arr3 = [5, 6];
// var result = arr1.concat(arr2);
var finalResult = arr1.concat(arr2,arr3)
// console.log(finalResult) 
console.log(finalResult)

//////////////////////////////                to string            //////////////////////////////////////////

var arr = [1, 2, 3];
console.log(arr.toString()); 

// ////////////////////////////////         slice()         /////////////////////////

var name = ["Nikhil", "Sayrabh","Prabhat","Yogesh"]
var newNames =  name.slice(1,3)
console.log(newNames)

////////////////////////////     splice  ===>  add and remove elements inside arry   / ///////////////////////////////



// var arr = [20,10,3,2,4,9]; 
// arr.splice(2,0,1)
// console.log(arr)

// var arr = [20,10,3,2,4,9]; 
// arr.splice(4,0,11,13,17)
// console.log(arr)

var arr = [20,10,3,2,4,9]; 
arr.sort((a,b)=> a>b?-1:1)
console.log(arr)
    

var arr = [20,10,3,2,4,9]; 
arr.sort((a,b)=> a>b?1:-1)
console.log(arr)






             





 