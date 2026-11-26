// 🚀 Real-World Application of Symbol()
// ✅ Application: Avoid Property Name Collision (Library Design)

// Suppose:

// Tum ek library / framework bana rahe ho
// Tum user ke object me extra data add karna chahte ho
// Lekin tumhe existing keys overwrite nahi karni

// ❌ Without Symbol (Problem)
let user = {
  name: "Anurag"
};

// Library code
user.id = 999; // conflict ho sakta hai

// ✅ With Symbol (Safe)
const LIB_ID = Symbol("libId");

function attachLibraryData(obj) {
  obj[LIB_ID] = "internal-123";
}

let user = {
  name: "Anurag"
};

attachLibraryData(user);

console.log(user.name);          
// Anurag

console.log(user[LIB_ID]);       
// internal-123


// ✔ No collision
// ✔ Hidden internal data
// ✔ Safe library design

// 🧠 Pehle problem samjho (Symbol ki zarurat kyu padi)
// 🎒 Real-life example

// Socho tumhara bag hai aur uspe name tag laga hai:

// let bag = {
//   name: "Anurag"
// };


// Ab maan lo:

// Tumhara dost bhi same bag use karta hai

// Wo bhi name likh deta hai

// bag.name = "Rahul";


// ❌ Problem: Purana data overwrite ho gaya

// ❓ JavaScript me ye problem kab hoti hai?

// Jab library / framework tumhare object me kuch add karta hai

// Aur same key ka naam user bhi use kar leta hai

// ✅ Solution: Symbol()
// 🔑 Symbol kya karta hai?

// Symbol() ek secret key banata hai

// Jo kabhi kisi aur key se match nahi hoti

// Chahe naam same ho

// 🔬 Simple proof (sabse important)
// let a = Symbol("id");
// let b = Symbol("id");

// console.log(a === b);


// 👉 Output:

// false


// 🧠 Matlab:

// Naam same hai "id",
// lekin dono alag-alag keys hain

// 🔹 Ab Object me Symbol use karte hain
// 👇 Normal object (string key)
// let user = {
//   name: "Anurag"
// };

// user.id = 1;


// ❌ Koi bhi id overwrite kar sakta hai

// ✅ Symbol ke saath (safe & secret)
// let secretId = Symbol("id");

// let user = {
//   name: "Anurag",
//   [secretId]: 101
// };

// console.log(user.name);        // Anurag
// console.log(user[secretId]);  // 101


// 🔐 secretId ek hidden key hai

// 👀 Hidden kyu bol rahe hain?
// for (let key in user) {
//   console.log(key);
// }


// 👉 Output:

// name


// ❗ Symbol key dikh hi nahi rahi

// 🤯 To Symbol ka matlab ek line me

// Symbol ek unique aur hidden key hoti hai jo object me data safely store karti hai bina kisi collision ke.

// 🚀 Real-life use (simple words)
// 🧩 Library ka case

// Tum React / Express jaisi library bana rahe ho
// Tum user ke object me apna internal data rakhna chahte ho

// ❌ Galat tareeka
// user.internal = "data"; // user already use kar sakta hai

// ✅ Sahi tareeka (Symbol)
// const INTERNAL = Symbol("internal");

// user[INTERNAL] = "data";


// ✔ User overwrite nahi kar sakta
// ✔ Accidentally access nahi hoga
// ✔ Safe design