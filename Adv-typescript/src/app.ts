// function sayHi (name:string):void {
//     (`Hello ${name}`);
// }

// sayHi("LLi");
// sayHi("Aliza");

// function getDiscount():number {
//     return 500;
// }

// function getAddress():string {
//   return "Thanyaporn";
// }

// (getAddress())

// const  checkNumber  =  (num:number):string => {
//     if(num % 2 === 0) {
//         return  "Even Number"
//     } else {
//         return "Odd Number"
//     }
// }

// const  total = (a: number, b:number): number => {
//     return a + b
// }

// (checkNumber(3));
// (total(100,200));

// const  showEmployee = (name:string, age:number, address:string="Bangkok") => {
//    console.log(`Name: ${name}, Age: ${age}, Address: ${address} `)
// }

// showEmployee("Aliza",22,"Japan")
// showEmployee("Kaong",22,"Korea")
// showEmployee("Bluklin",22,"USA")
// showEmployee("Baely",27)

// const person = {
//     name: "Aliza",
//     age: '23'
// }

// const person02 :{name:string,age:number}= {
//   name:"Baely",age:30
// } 


// const showDetail = (data: {name:string,age:number}):void => {
//     console.log(`Name: ${data.name} , age: ${data.age}`)
// }

// showDetail(person02)

// const position : {lat:number ,long:number} = {lat:10,long:20}

// const randomPosition = ():{lat:number,long:number} =>{
//     return {
//         lat: Math.random(),
//         long: Math.random()
//     }
// }

// console.log(randomPosition())

// function showDetail(data: {name:string,age:number}) {
//     console.log(`Name; ${data.name}, Age: ${data.age}`)
// }



// showDetail({
//     name:"Janny",
//     age: 30,
   
// });

// interface Employee  {
//     readonly id:number,
//      name: string,
//     readonly salary:number,
//      phone?: string
// }

// let emp1:Employee = {id: 1,name: "LL",salary:50000, phone:" 094-xxx-xxxx"}
// emp1.name  = "Kenny";
// emp1.phone = "098-888-8888";

// console.log(emp1)
// let emp2: Employee = { id: 2,name: "Aliza", salary: 100000, phone: "0000000"}
// let emp3: Employee = {id:3,name: "Jazzy",salary:50000}
// emp1.id = 100;
// emp1.name = "Aliaza";
// emp1.salary = 100000;
// emp1.phone = "0000000"
// console.log(emp1)
// console.log(emp2)
// console.log(emp3)


//Normal
// const user01:string = "Alicia"
// const user02: string = "Kennedy"

//array
// const users:string[] = ["Beir","Kris"]
// users.push("Jannis")
// users.push("Beir")
// users.push("Kris")
// users.push("100")

// console.log(users)

// const Ages:number[] = [11,22,33,44]
// console.log(Ages)

// const users:string[] = ["Alex","Bruk","Dan"]
// users[0] = "Sky"
// users[1] = "Babe"
// console.log(users[0])
// console.log(users[1])
// console.log(users[2])

// users.push("Jill")
// console.log(users.length)

// for(let i = 0;i < users.length;i++){
//    console.log(`No ${i}:${users[i]}`)
// }

// users.forEach((element)=> {
//     console.log(`Name: ${element}`)
// })

// type Employee = {
//     name: string
//     salary: number
//     department?: string
// }

// const employees: Employee[]=[]
// employees.push({name:"Babe",salary: 50000,department: "programmer"})
// employees.push({name:"Jazz",salary: 50000})
// employees.push({name:"Cyan Blue",salary: 50000,department: "Software Eng"})

// employees.forEach((element)=> {
//     console.log(element)
// })

// console.log(employees[0])

// for(let person of employees) {
//     console.log(person)
// }

// function sayHi():string
// function sayHi(name:string): string 
// function sayHi(name?:unknown):unknown{
//     if(!name){
//             return `Hello Typescript`
//     }
//     if(typeof name == "string"){
//             return `Hello ${name}`
//     }
//     throw new Error("Type of Data is not correct")
// }

// console.log(sayHi())
// console.log(sayHi("Cyan"))

// function total(a:number,b:number):number{
//         return a + b
// }

// function total(a:string,b:string):string{
//         return (parseInt(a) + parseInt(b)).toString();
// }
// console.log(total(100,200))
// console.log(total("100","200"))

// function total(a:number,b:number) :number
// function total(a:string,b:string) :string
// function total(a:unknown,b:unknown): unknown{
//     if( typeof a == "number" && typeof b == "number"){
//         return a + b
//     }
//     if(typeof a == "string" && typeof b == "string"){
//         return parseInt(a) + parseInt(b)
//     }
//     throw new Error("type of data is not correct")
// } 

// console.log(total(100,200))
// console.log(total("100","200"))

// const section = ["Account","Finance",]
// const departments = ["Programmer","Marketing","Graphic"]
// departments.push(...section)

// console.log(departments)

// function total(a:number,b:number):number {
//     return a + b
// }
// function total02(a:number,b:number,c:number):number{
//     return a + b + c ;
// }
// function total03(a:number,b:number,c:number,d:number):number{
//     return a + b + c + d;
// }

// console.log(total(100,200))
// console.log(total02(100,200,300))
// console.log(total03(100,200,300,400))

// const total = (...numbers:number[]) => {
//         return numbers.reduce((result,value)=> {
//             return result + value
//         },0)
// }

// console.log(total(100,200))
// console.log(total(100,200,300))
// console.log(total(100,200,300,400))
// console.log(total(100,200,300,400,500))

// const colors:string[] = ["Red","Green","Blue"]
// const R:string= colors[0]
// const G:string = colors[1]
// const B:string = colors[2]
// const [R,G,B] = colors
// console.log(R)
// console.log(G)
// console.log(B)

// const person = {
//     Name: "Cyan B",
//     Age: 25,
//     Address: "NewZealand"
// }

// const {Name,Age,Address} = person

// console.log(Name)
// console.log(Age)
// console.log(Address)

// const point:[number,string] = [10,"Charles"]
// point[0] = 100
// point[1] = "Frank"
// console.log(point)

// const point:[number,number] = [10,20]
// const goodStatus:[number,string] = [200,"OK"]

// console.log(goodStatus)

// const point:[x:number,y:number] = [10,20]
// const goodStatus:[code:number,status:string] = [200,"OK"]
// const notFound:[code:number,status: string] = [404,"Not found web page"]
// const badRequest:[code:number,status:string] = [404,"Invalid Request"]
// const serverError:[code:number,status: string] = [500,"Internal Server Error"]

// console.log(point)
// console.log(goodStatus)
// console.log(notFound)
// console.log(badRequest)
// console.log(serverError)

type HttpStatusCode = [number,string]

const goodStatus:HttpStatusCode = [200,"OK"]
const notFound:HttpStatusCode = [404,"Not found web page"]
const badRequest:HttpStatusCode = [404,"Invalid Request"]
const serverError:HttpStatusCode = [500,"Internal Server Error"]

console.log(goodStatus)
console.log(notFound)
console.log(badRequest)
console.log(serverError)