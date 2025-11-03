const { countTotalWords, findLongestWord, countTotalLines } = require('../src/textAnalyzer.js');

describe('Text Analyzer Tests', () => {

  // --- Tests for countTotalWords ---
  describe('countTotalWords', () => {
    test('should count words in a simple string', () => {
      const text = "Hello world, this is a test.";
      expect(countTotalWords(text)).toBe(6);
    });

    test('should return 0 for an empty string', () => {
      expect(countTotalWords("")).toBe(0);
    });

    test('should handle text with extra spaces and newlines', () => {
      const text = "  Hello \n world  ";
      expect(countTotalWords(text)).toBe(2);
    });
  });

    // --- Tests for findLongestWord ---
  describe('findLongestWord', () => {
    test('should find the longest word in a simple string', () => {
      const text = "The quick brown fox jumps over the lazy dog";
      expect(findLongestWord(text)).toBe("quick"); // or "brown"
    });

    test('should find the longest word when it includes punctuation', () => {
      // Assumes your function cleans punctuation as shown in the previous step
      const text = "What is programming? It's problem-solving.";
      expect(findLongestWord(text)).toBe("problemsolving");
    });
    
    test('should return null for an empty string', () => {
      expect(findLongestWord("")).toBe(null);
    });
  });

    // --- Tests for countTotalLines ---
  describe('countTotalLines', () => {
    test('should count a single line', () => {
      const text = "This is one line.";
      expect(countTotalLines(text)).toBe(1);
    });

    test('should count multiple lines', () => {
      const text = "Line 1\nLine 2\nLine 3";
      expect(countTotalLines(text)).toBe(3);
    });

    test('should return 0 for an empty string', () => {
      expect(countTotalLines("")).toBe(0);
    });
  });

});