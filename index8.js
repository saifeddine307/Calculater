let n_one = 10 ; 
let n_two = 20 ;
console.log(n_one.toString() + n_two.toString());
console.log(`${n_one}${n_two}`);
console.log(typeof'${n_one}${n_two}');
console.log(n_one+ "\n" + n_two);
console.log("'-I'm In\n\\\\\nLove \\\\ *** ...\n== With ==\n\\\"\\\"'\\\"\\\"\"\n\"\"JavaScript\"\"");
let a = 21;
let b = 20;

console.log(`_${a}_${b}${a}_${b}${a}_${b}`);

let friends = ["Ahmed", "Sayed", "Ali", 1, 2, "Mahmoud", "Amany"];
let index = 0;
let counter = 0;

while (index < friends.length) {
  // فحص أن العنصر عبارة عن نص (String) وأنه لا يبدأ بحرف A
  if (typeof friends[index] === "string" && !friends[index].startsWith("A")) {
    counter++; // زيادة العداد الخاص بالطباعة
    console.log(`${counter} => ${friends[index]}`);
  }
  index++; // الانتقال للعنصر التالي داخل المصفوفة
}
let start = 1;
let end = 6;
let breaker = 2;

for (let i = start; i <= end; i++) {
  console.log(i);
  for (let j = breaker; j < end; j += breaker) {
    console.log(`-- ${j}`);
  }
}

// Output المطلوب:
// "1 => Sayed"
// "2 => Mahmoud"