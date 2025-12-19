let stringArr = ['one','hey','Lly']

let guitars = ['stat','les  Paul', 5150]

let mixData = ['Evil',1984, true]

stringArr[0] = 'John'
stringArr.push('Hey')

guitars[0] = 1984
guitars.unshift('Jim')

let test = []
let bands: string[] = []
    bands.push('Van helen')

//tuple
let myTuple: [string,number,boolean] = ['Dave',42,true]
let mixed = ['John',1,false]
    
myTuple[1] = 42

//Object
let myObject: object
myObject = []
console.log(typeof myObject)
myObject = bands
myObject = {}

const exampleObj = {
    prop1: 'Dave',
    prop2: true
}

exampleObj.prop1 = 'John'

interface Guitarist {
    name?: string,
    active: boolean,
    albums: (string|number) []
}
let evh: Guitarist = {
    name: 'Eddie',
    active: false,
    albums: [1984, 5150,'OU812']
}


let jp: Guitarist = {
    active:true,
    albums: ['I', 'II','IV']
}

const greetGuitarist = (guitarist: Guitarist)=> {
   if(guitarist.name) {
       return `Hello ${guitarist.name?.toUpperCase()}!`
   }
   return 'Hello!'
}

console.log(greetGuitarist(jp))

//Enums

enum Grade {
    U = 1,
    D,
    C,
    B,
    A,
}
console.log(Grade.U)
