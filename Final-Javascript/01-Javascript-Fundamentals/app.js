var filename = 'app'
console.log(`hi there from ${filename}`)

// all files get combined into singl file and for all that file there is single global object called window
var randomGuy = "Simpson add" // ye sala window object me jayega
anurag ='batman' // ye bhi window object me jayega 
let animal = "Lion"
const bird = "parrot"
// console.log(window.randomGuy);

// javascript me global scope and function scope hi hota hai khud se let likhne se block scope hota hai
// localscope === functionscope
function show(){
    if(1){

        var functionScope = "Hey"
        let blockscope = "hii"

        
    }
    console.log(functionScope);
    
}

show()

// abcd  windows
// var abc  global function scoped or localscope
// let/const block scope create hoga


// datatype
// primitive
// undefined  undefined means a variable has been declared but has not yet been assigned a value :
var testVar;
console.log(testVar); //shows undefined
console.log(typeof testVar); //shows undefined

// null is an assignment value. It can be assigned to a variable as a representation of no value :
var testVar = null;
console.log(testVar); //shows null
console.log(typeof testVar); //shows object
// Number
// 2 ka power 53 -1
console.log(Number.MAX_SAFE_INTEGER);

// BigInt
let num = BigInt(Number.MAX_SAFE_INTEGER * Number.MAX_SAFE_INTEGER)
console.log(num);

// Symbol
let obj = {name:"react"}
obj[Symbol()] = "11"
console.log(obj);

const way1 = Symbol()
const way2 = Symbol("hiii")
const objj = {}

objj[way2] = "my password"
console.log(objj);


console.log("hi"+objj.description)

// String
// Boolean

// non primitive
// object



function greet(){
    console.log("Hii")
}

greet()


var myname
console.log(myname);




const userId = Symbol("userId");

let user = {
  name: "Anurag",
  age: 23,
  [userId]: 101
};

console.log(user.name);       
// Anurag

console.log(user[userId]);   
// 101

for (let key in user) {
  console.log(key, user[key]);
}