// const cars = ['A', 'B', 'C', 'D', 'E']; 

// for (let i = 0; ; i++) {
//   if (i <= 10) {
//     console.log(i);
//   } else {
//     break;
//   }
// }

// function summation() {
//   let sum = 0;
//   let array = [];

//   for (let i = 0; i <= 10; i++) {
//     array.push(i);
//   }

//   for (let j = 0; j < array.length; j++) {
//     sum = sum + array[j];
//   }

//   return sum;
// }

// console.log(summation());

// function sumOfEven() {
//   let sum = 0;

//   for (let i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//       sum = sum + i;
//     }
//   }
//   return sum;
// }

// console.log(sumOfEven())

function multiplyingTable(num) {
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
      console.log(`${num} * ${i} is ${num * i}`);
    }
  }
}
multiplyingTable(5)

const usedMB = process.memoryUsage().heapUsed / 1024 / 1024;
console.log(`Heap Used: ${usedMB.toFixed(2)} MB`);