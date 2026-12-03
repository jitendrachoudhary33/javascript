/////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////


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

/////////////////////////////////////////////////////////////////////////

// let mat = [
//     [10,20,30],
//     [40,50,60],
//     [70,80,90]
// ];
// let res = "  "
// for (let i = 0 ; i<mat.length ; i++){
//     if (i == 1 ){
//         for (j=mat[i].length-1 ; j>=0 ;  j--){
//         res += mat[i][j] + "  " 
//     }
//     }
//     else{
//         for (j=0 ; j<mat[i].length; j++){
//         res += mat[i][j] + "  "   
//     }
//     }
// }
// console.log(res)

// print all number outside the arrry of rowssssssssss

// let matrix = [
//     [10,20,30],
//     [40,50,60],
//     [70,80,90]
// ];
// result = " "
// // for (const marks of matrix[1]){
// //     result+=marks+" "
// // }
// // console.log(result)

// for(let i=0 ; i<matrix[2].length ; i++ ){
//     result+= matrix[2][i] + " ";
// }
// console.log(result)


// print all number outside the arrry of rowssssssssss

// let matrix = [
//     [10,20,30],
//     [40,50,60],
//     [70,80,90]
// ];
// let result = " "
// for(let i=0 ; i<matrix.length ; i++ ){
//     result+= matrix[i][1] + " ";
// }
// console.log(result)

// ///////////////////////////////////////////////////////////////////

// let matrix = [
//     [10,20,30],
//     [40,50,60]
// ]
// console.log(matrix[1][1])



// let matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (let i = matrix.length-1; i >= 0; i--) {
//     for (let j = matrix[i].length-1; j >=0 ; j--) {
//         console.log(matrix[j][i]);
//     }
// }


/////////////////////////////        IMPORTANT  QUESTION  /////////////////////////////

let matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

for (let i = matrix.length-1; i >= 0; i--) {
    if (i == 1){
        for (let j = 0; j < matrix.length ; j++ ) {
        console.log(matrix[j][i]);
    }
}
    else {
        
    for (let j = matrix[i].length-1; j >=0 ; j--) {
        console.log(matrix[j][i]);
    }
    
}
}


