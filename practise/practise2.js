/////~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//// Question = 1 

// setTimeout(() => {
//     console.log("Exam starts now .")
// },2000);


//// Question = 2 

// const productPrices = [450, 780, 320, 900, 550, 670];
// let a = productPrices.slice(1,4)
// t=0
// a.forEach((ele)=>{
//     t+=ele
// })
// console.log(a)
// console.log(`Total is ${t}`)

///// Question = 3 


// function greater(...nums){
//     return  nums.filter(ele => ele>80)
// }
// console.log(greater(75, 88, 92, 60, 85))


//// Question = 4 

// const productPrices = [450, 780, 320, 900, 550, 670];
// t=0
// i=Infinity
// productPrices.forEach((ele)=>{
//     t+=ele
//     if(ele<i){
//         i=ele
//     }
// })
// console.log(`Total : ${t}`)
// console.log(`MInimum : ${i}`)

//// Question = 5 

// class car {
//     constructor(model,year){
//         this.model = model;
//         this.year = year
//     }
//     details(){
//         return `Model: ${this.model}, Year: ${this.year}`
//     }
// }
// let car1=new car("tsta",2424)
// console.log(car1.details())

//// Question = 6 

// const productPrices = [450, 780, 320, 900, 550, 670];
// let a=productPrices.filter((ele)=>{
//     return ele<600
// })
// a.reverse()
// console.log(a)

//// Question = 7 

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// const copy=[...cities]
// copy.sort()
// copy.push("Gandinagar")
// console.log(copy.join("-"))

//// Question = 8 

// let num=4;
// if (num==0){
//     console.log("Zero")
// }else{
//     console.log("Non-zero")
// }

//// Question = 9 

// c=0
// let a=setInterval(()=>{
//     c+=1
//     console.log("Processing.....")
//     if(c===4){
//         clearInterval(a)
//     }
// },1000)

//// Question = 10 

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// const copy = [...cities]
// copy.splice(0,2,"Ahemdabad","Mehsana")
// console.log(copy)

//// Question = 11 

// let arr = {
//     "title": "Clean Code",
//     "author": "Robert",
//     info() {
//         return `${this.title} by ${this.author}`
//     }
// }

//// Question = 12 

// const productPrices = [450, 780, 320, 900, 550, 670];
// const copy = [...productPrices];
// copy.splice(3,3)
// // copy.push(1100,1300)
// let a = copy.concat([1100,1300])
// console.log(copy)
// console.log(a)

//// Question = 13 

// for (let i=10 ; i>0;i--){
//     console.log(i)
// }

// let i=10;
// while(i>0){
//     console.log(i)
//     i--
// }

//// Question = 14 

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// let a=cities.filter((ele)=>{
//     return ele.length>7
// })
// console.log(a.join("|"))

//// Question = 15 

// const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };

// let a = (i)=>{
//     return i.price*0.8
// }

// console.log(a(laptop))

//// Question = 16 

// class person {
//     constructor(name){
//         this.name=name
//     }
// }
// class employee extends person{
//     constructor(name,salary){
//         super(name)
//         this.salary=salary
//     }
// }
// let employee1 = new employee("Neha",42000)
// console.log(employee1)

//// Question = 17 

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// let a=cities.map((ele)=>{
//     return ele.toUpperCase()+" city"
// })
// console.log(a)


//// Question = 18 

// console.log(x);  //// undefined
// var x = 10;
// console.log(x); //// 10 

//// Question = 19 

// const laptop = { "brand": "Dell", "price": 55000, "model": "Inspiron" };
// console.log(`${laptop.brand} ${laptop.model} is priced at ${laptop.price}`)

//// Question = 20 

// i=1;
// while(i<=4){
//     j=i**3
//     i++
//     console.log(j)
// }

//// Question = 21 

// const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
// const copy ={...laptop};
// copy['color']="black"
// copy.ram="16GB"
// console.log(copy)

//// Question = 22 

// const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
// const { brand, model, warranty = 1 } = laptop;
// laptop.warranty = warranty;
// console.log(brand, model, laptop.warranty)

//// Question = 23 

// const arr = [1,2,3,4]
// arr.push(5)
// // console.log(arr)
// arr=[1,2,3,4]
// console.log(arr)

//// Question = 24 

// const product = {
//   name: "Keyboard",
//   "product brand": "Logitech",
//   prices: { base: 1299, sale: 999, bulk: 850 }
// };
// console.log(product.name,",",product['product brand'])

//// Question = 25 

// function product(w,...nums){
//     // let a=1
//     // nums.forEach((e)=>{
//     //     a*=e
//     // })
//     // return a
//     return nums.reduce((s,d)=>s*d,1)
// }
// console.log(product(2,4,5,3))

//// Question = 26 

// const prices = { base: 1299, sale: 999, bulk: 850 };
// let s=0;
// let c=0;
// for (let i in prices){
//     s+=prices[i];
//     c++
// }
// console.log(`Average : ${(s/c).toFixed(2)}`)

//// Question = 27 

// const numbers = [12, 25, 8, 40, 15, 30];
// let b=numbers.reduce((e,a)=>{ 
//     return e+=(a**2)
// },0)
// console.log(b)

//// Question = 28 

// let prop = "status";
// let obj = {
//     [prop]: "Active",
//     check() {
//         return "Active";
//     }
// };
// console.log(obj);

//// Question = 29 

// const numbers = [12, 25, 8, 40, 15, 30];

// const copy = [...numbers]
// copy.shift()
// copy.pop()
// copy.push(50)
// console.log(copy)

//// Question = 30 



