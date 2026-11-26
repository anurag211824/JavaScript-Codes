//push method
// let lang = ["Html","Css"]
// lang.push("JavaScript")
// console.log(lang);

// let names = []
// for(let i = 1;i<=3;i++){
//   names.push(Math.round(Math.random()*10) +"abc")
// }
// console.log(names);


// let nums = [[1,2,3]]
// console.log(nums);
// nums[0].push(5)
// console.log(nums);

//pop method
// let a = [5, 10, 15, 20]
// a.pop()
// console.log(a);


// let x = [].pop()
// console.log(x);

// let y = ["a","b","c"].pop("d")
// console.log(y);


// shift and unshift method

// let color = ["red","green","blue"]
// let firstColor = color.shift()
// console.log(firstColor);

// const a = "hello".split("")
// console.log(a);

// const nums = [1,2,3,4]
// for(let i = 0;i<3;i++){
//    let a = nums.shift()
//    console.log(a);
   
// }

// console.log([].shift());


// let arr = [3,4];
// let b = arr.unshift(1,2)
// console.log(b);
// arr.unshift(b);
// console.log(arr);


// let arr = []
// const arr1 = [1,3,3,4,4,5,5,6,6,7,7,7,4,4,5,5,6,3,2,4,5,5,5,6,6,6,6]
// arr.unshift(...arr1)
// console.log(arr);


// map
// 1️⃣ Convert array of numbers to strings
// let input = [1, 2, 3]
// const output = input.map((ele)=>String(ele))
// console.log(output);

// 2️⃣ Extract a specific property from an array of objects
// input = [{name:"A", age:20}, {name:"B", age:30}]
// output = ["A", "B"]
// const userDetails = [{name:"A", age:20}, {name:"B", age:30}]
// const nameOnly = userDetails.map((ele)=>{
//     return ele.name
// })
// console.log(nameOnly);


// 3️⃣ Add a new property to every object
// Input:
// [{id:1},{id:2}]
// Output:
// [{id:1, active:true}, {id:2, active:true}]
// const input = [{id:1},{id:2}]
// const output = input.map((ele)=>{
//     return {...ele,active:true}
// })
// console.log(output);

// 4️⃣ Format prices
// Input:
// [100, 250, 999]
// Output:
// ["$100.00", "$250.00", "$999.00"]
// const costs = [100, 250, 999]
// const costsIndoller = costs.map((cost)=>{
//     let = String(cost)
//     return "$"+cost+".00"
// })
// console.log(costsIndoller);

// 5️⃣ Convert API response into UI-friendly format
// Input:
// [{first:"Anu", last:"Gupta"}, {first:"Riya", last:"Shah"}]
// Output:
// ["Anu Gupta", "Riya Shah"]
// const input =  [{first:"Anu", last:"Gupta"}, {first:"Riya", last:"Shah"}]
// const output = input.map((user)=>{
//     return user.first +" "+ user.last
// })
// console.log(output);

// 6️⃣ Clean and normalize user input
// Input:
// ["  apple ", "BANANA", " Mango "]
// Output:
// ["apple", "banana", "mango"]
// const input  =  ["  apple ", "BANANA", " Mango "]
// const output = input.map((fruit)=>fruit.trim().toLowerCase())
// console.log(output);



const saying  = new Map()

saying.set("dog","bark")
saying.set("cat","meow")
saying.set("lion","roar")

// console.log(saying);

// saying.forEach((sound,animal)=>{
//     console.log(sound,animal);
    
// })

// for([animal,sound] of saying){
//     //console.log(animal,sound);
//   console.log(saying.get(animal))
//   console.log(saying.has(animal));

  
// }
// console.log(saying.size);



const msgs = [
 { from: "Anurag", msg: "Hi" },
 { from: "Riya", msg: "Hello" },
 { from: "Anurag", msg: "How are you?" }
];

const chatMap = new Map();

for (const { from, msg } of msgs) {
  if (!chatMap.has(from)) chatMap.set(from, []);
  chatMap.get(from).push(msg);
}
console.log(chatMap);

console.log(Object.fromEntries(chatMap));



const logs2 = [
  { user: 1, country: "India" },
  { user: 2, country: "USA" },
  { user: 3, country: "India" }
];

const countryMap = new Map();

for (const log of logs2) {
  countryMap.set(log.country, (countryMap.get(log.country) || 0) + 1);
}

console.log(Object.fromEntries(countryMap));
