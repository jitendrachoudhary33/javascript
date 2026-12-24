///////////////////////////////////////////////////////////////////////////////////


// const orders = [
//     {
//         orderId:1,
//         products:[
//             {name:"Laptop",price:50000,quantity:1},
//             {name:"Mouse",price:500,quantity:2}
//         ]
//     },
//     {
//         orderId:2,
//         products:[
//             {name:"Mobile",price:20000,quantity:2},
//             {name:"Headphone",price:2000,quantity:1}
//         ]
//     }
    
// ]
// let totalPrice = 0;
// for (let i=0 ; i<orders.length;i++){
//     for (let j=0 ; j<orders.length;j++){
//         priceEach = orders[j]["products"][i]["price"]*orders[j]["products"][i]["quantity"]
//         totalPrice+=priceEach
//     }
// }
// console.log(totalPrice)

/////////////////////////////////////////////
///////////////////////////////////////////////////////////////

// const employees = [
//     {name:"Amit",department:"IT"},
//     {name:"Rahul",department:"HR"},
//     {name:"Priya",department:"IT"},
//     {name:"Neha",department:"Sales"},
//     {name:"Raj",department:"HR"},
//     {name:"Karan",department:"IT"}
// ]
// obj = {}
// for (let i of employees){
//     if(obj[i["department"]]==undefined){
//         obj[i["department"]] = 1
//     }
//     else{
//         obj[i["department"]]++
//     }
// }
// console.log(obj)

/////////////////////////////////////////////////////////////////////////////

// const sales = [
//     {category: "Electronics",amount:5000},
//     {category: "Fashion",amount:2000},
//     {category: "Electronics",amount:3000},
//     {category: "Fashion",amount:4000},
//     {category: "Food",amount:1000},

// ]
// obj = {}
// for (let i of sales){
//     if(obj[i["category"]]==undefined){
//         obj[i["category"]] = i["amount"]
//     }
//     else{
//         obj[i["category"]] += i["amount"]
//     }
// }
// console.log(obj)


///////////////////////////////////////////////////////////////////////////


// const employees = [ 
//     { id: 1, name: "Rahul", department: "IT", salary: 50000 },
//     { id: 2, name: "Amit", department: "HR", salary: 35000 }, 
//     { id: 3, name: "Priya", department: "IT", salary: 75000 }, 
//     { id: 4, name: "Neha", department: "HR", salary: 45000 }, 
//     { id: 5, name: "Raj", department: "Sales", salary: 60000 },
//     { id: 6, name: "Simran", department: "IT", salary: 90000 },
//     { id: 7, name: "Karan", department: "Sales", salary: 40000 }
// ]
// Expected Output:

// IT: {
// totalSalary: 215000, 
// averageSalary: 71666.67, 
// highestPaid: "Simran"
// },

// HR:{
//     totalsalary: 80000, 
//     averages lary: 40000, 
//     highestPaid: "Neha"
// }

// Sales: {
//     totalSalary: 100000, 
//     averageSalary: 50000, 
//     highestPaid: "Raj"  
// }

// let dic = {}

// for (let employee of employees){
//     let dic2 = {}
//     const {department,salary,name}=employee;
//     // console.log(department,salary,name)
//     let totalSalary = 0 ;
//     if (dic[employee["department"]] == undefined){
//         dic[employee["department"]] = employee["name"] + ",";
//         dic2[employee]=totalSalary
//         totalSalary = salary
//         // dic["salary"]+=salary

//         // console.log(totalSalary)
//         // console.log(employees["salary"])

//     }
//     else{
//         dic[employee["department"]]+=employee["name"] + ","
//         // totalSalary += salary
//         // console.log(totalSalary)
//         // dic["salary"]+=salary
//     }

//     // console.log(employee["department"])
// }
// console.log(dic)

////~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~




