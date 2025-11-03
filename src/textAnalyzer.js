const fs = require('fs');

function countTotalWords(text) {
  if (!text) return 0;
  const words = text.split(/\s+/).filter(word => word.length > 0);
  return words.length;
}

function findLongestWord(text) {
  if (!text) return null;
  const words = text.split(/\s+/).filter(word => word.length > 0);
  
  let longestWord = "";
  for (const word of words) {
    const cleanWord = word.replace(/[^a-zA-Z]/g, ""); 
    if (cleanWord.length > longestWord.length) {
      longestWord = cleanWord;
    }
  }
  return longestWord;
}

function countTotalLines(text) {
  if (!text) return 0;
  return text.split('\n').length;
}

console.log("--- Analyzing data/quotes.txt ---");
const quotesContent = fs.readFileSync('./data/quotes.txt', 'utf8');

console.log("Total Words:", countTotalWords(quotesContent));
console.log("Longest Word:", findLongestWord(quotesContent));
console.log("Total Lines:", countTotalLines(quotesContent));

console.log("\n--- Analyzing data/sample-text.txt ---");
const sampleContent = fs.readFileSync('./data/sample-text.txt', 'utf8');

console.log("Total Words:", countTotalWords(sampleContent));
console.log("Longest Word:", findLongestWord(sampleContent));
console.log("Total Lines:", countTotalLines(sampleContent));

module.exports = {
  countTotalWords,
  findLongestWord,
  countTotalLines
};