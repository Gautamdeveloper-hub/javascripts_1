console.log("hey gautam");

let a = 5;
let b = 10;
let c = a + b;
console.log(c);

{
  let a = 10;
  console.log(a);   // let le bracket vitra ko lai badi important dinxa so it is block scope .
}
let x = "developer";
let y = 22;
let z = 3.55;
let d = true;
let f = undefined;
let e = null;
console.log(x, y, z, d, e, f);
console.log(typeof x, typeof y, typeof z, typeof d, typeof e, typeof f);

//object

const A = {
  name: "gautam",
  jod: "Developer",
  is_developer: "true",
};

console.log(A);
A.salary = "50000";
console.log(A);

A.salary = "100000";
console.log(A);



const employees = [
  {
    name: "Anuraj",
    role: "Mern stack Developer",
    salary: "100000",
    isGood_developer: "true",
  },
  {
    name: "Anup",
    role: "Full stack Developer",
    salary: "50000",
    isGood_developer: "false",
  },
];
console.log(employees);
console.log(employees[0])




