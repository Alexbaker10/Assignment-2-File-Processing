const fs = require('fs');

function calculateSum(numbers) {
  let sum = 0;
  for (const num of numbers) {
    sum += num;
  }
  return sum;
}

function findHighest(numbers) {
  if (numbers.length === 0) return null;
  let highest = numbers[0];
  for (const num of numbers) {
    if (num > highest) {
      highest = num;
    }
  }
  return highest;
}

function findLowest(numbers) {
  if (numbers.length === 0) return null;
  let lowest = numbers[0];
  for (const num of numbers) {
    if (num < lowest) {
      lowest = num;
    }
  }
  return lowest;
}

function calculateAverage(numbers) {
  if (numbers.length === 0) return 0;
  const sum = calculateSum(numbers);
  return sum / numbers.length;
}

function readAndProcessNumbers(filePath) {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const lines = fileContent.split('\n');
  const numbers = [];
  
  for (const line of lines) {
    const trimmedLine = line.trim(); 
    if (trimmedLine.length > 0) {
      numbers.push(parseFloat(trimmedLine)); 
    }
  }
  return numbers;
}

console.log("--- Analyzing data/sample-numbers.txt ---");
const sampleNumbers = readAndProcessNumbers('./data/sample-numbers.txt');

console.log("Numbers:", sampleNumbers);
console.log("Sum:", calculateSum(sampleNumbers));
console.log("Highest:", findHighest(sampleNumbers));
console.log("Lowest:", findLowest(sampleNumbers));
console.log("Average:", calculateAverage(sampleNumbers));

module.exports = {
  calculateSum,
  findHighest,
  findLowest,
  calculateAverage
};