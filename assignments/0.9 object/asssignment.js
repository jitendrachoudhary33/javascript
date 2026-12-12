// // ///////////////////////////////////////////////////////////////////////////////////////////////////////

// var book = {
//     title:"Harry Potter",
//     auther:"Lord Voldemort",
//     pages:795

// }
// console.log(book)

// // ///////////////////  /////////////////////////////////////////

// var student = {
//     name:"jitesh"
// }
// var greet=()=>{
//     console.log("Hello",student["name"])
// }
// greet()

// // ////////////////////////////////////////////////////////////////

// var  student = {name : "Rahul", age : 20, city : "Delhi"
// }
// console.log(student)                     

// // ////////////////////////////////////////////////////////////////


// var obj = new Object({
//     name:"jitesh",
//     age:"20"
// })
// console.log(obj)
// console.log(obj["name"],obj["age"])
// console.log(obj["name"],obj["age"])
// obj.course="python"
// obj["University or collage"]="SU"
// console.log(obj)

// ////////////////////////////////////////////////////////////////////

// var obj = {
//     name:"Aryan",
//     greet:function(){
//         console.log("Hello")
//     }
// }
// obj.greet()

// // ////////////////////////////////////////////////////////////////////

// var obj = {
//     name:"Aryan",
//     greet:function(){
//         console.log("Hello")
//     }
// }

// // ///////////////////////////////////////////////////////////////////////

// function Student(name,age,marks){
//     this.name = name;
//     this.age=age;
//     this.marks=marks
// }
// const student1 = new Student("Priya", 18, 90);
// console.log(student1)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   SECTION = 6 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var student = {
//     name:"jitesh",
//     age:19,
// }
// student.age=20
// console.log(student)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var student = {
//     name:"jitesh",
//     age:19,
//     course:"CSE"
// }
// student.age=20
// student["course"] = "Mechenical"
// console.log(student)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var student = {
//     name:"jitesh",
//     age:19
// }
// student.age="twenty"
// console.log(student)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   SECTION = 7 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var student = {
//     name:"jitesh",
//     age:19
// }
// delete student.age
// console.log(student)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// var student = {
//     name:"jitesh",
//     age:19
// }
// delete student.course 
// console.log(student)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var product = {
    name:"Smart TV",
    price:10223,
    rating:9.0,
    offer:"no offer now"
}
delete product.price;
delete product.offer
console.log(product)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var student = {
    name:"jitesh",
    age:19
}
delete student.age
console.log(student["age"])

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   SECTION = 8 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var student = {
    name:"jitesh",
    marks:[60,80,90,100]
}
console.log(student.marks)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var workshop = {
    name:"AWS",
    adress:{
        city:"Ahemdabad"
    }
}
console.log(workshop.adress)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var product = {
    type:"color",
    colors:["Red","Black","Green","Blue"],
    address:{
        city:"Gujrat"
    }
}
console.log(product)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var student = {
    name:"jitesh",
    marks:[60,80,90,100],
    greet:function(){
        return `Hello ${this.name}`
    }
}
console.log(student.greet())

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   SECTION = 9 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var study = {
    name:"method",
    greet:function(){
        return "hii"
    }
}
console.log(study.greet())

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var students = {
    name:"jitesh",
    getDetails:function(){
        return this.name
    }
}
console.log(students.getDetails())

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var student = {
    name:"Aryan",
    mark:40,
    isPass:function(){
        if (this.mark>=40){
            return true
        }else{return false}
    }
}
console.log(student.isPass())

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var person = {
    name:"Divyansh",
    age:18,
    isAdult : function(){
        if(this.age>=18){return `${this.name} is Adult.`}
        else{return `${this.name} is  below 18.`}
    }
}
console.log(person.isAdult())

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   SECTION = 10 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var product = {
    name:"Smart TV",
    price:10223,
    rating:9.0,
    offer:"no offer now"
}
for(let key in product){
    console.log(key)
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var product = {
    name:"Smart TV",
    price:10223,
    rating:9.0,
    offer:"no offer now"
}
for(let i in product){
    console.log(product[i])
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var product = {
    name:"Smart TV",
    price:10223,
    rating:9.0,
    offer:"no offer now"
}
let t=0;
for(let i in product){
    t+=1
}
console.log(`Total properties are ${t}`)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var product = {
    name:"Smart TV",
    price:10223,
    rating:9.0,
    offer:"no offer now"
}
for(let i in product){
    // console.log(typeof(product[i]))
    if(typeof(product[i]) === "number"){
        console.log(`${i}:${product[i]}`)
    }
}


// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   SECTION = 11 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var student = {
    address : {
        city:"Alwar",
        pinCode:321605
    }
}
 
console.log(student.address)

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var company = {
    name: "Google",
    industry: "Technology",
    address: {
        city: "California",
        country: "USA",
        pincode: 94043
    },
    employees: ["Aryan", "Rahul", "Jitesh", "Ananya"]
};

console.log(company);

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var company = {
    name: "Google",
    industry: "Technology",
    address: {
        city: "California",
        country: "USA",
        pincode: 94043
    },
    employees: ["Aryan", "Rahul", "Jitesh", "Ananya"]
};
for (let i in company.address){
    console.log(`${i} : ${company.address[i]}`)
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~   SECTION = 12 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var student = [
    {name:"Aryan",EnrollmentNumber:113599},
    {name:"Divyansh",EnrollmentNumber:114699},
    {name:"Suman",EnrollmentNumber:133529},
]

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

var student = [
    {name:"Aryan",EnrollmentNumber:113599,mark:70},
    {name:"Divyansh",EnrollmentNumber:114699,mark:90},
    {name:"Suman",EnrollmentNumber:133529,mark:80},
]
for(let i of student){
    console.log(i)
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````







// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````









// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````














// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````













// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````











// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````
















// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````

















// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````










// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````














// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~````






