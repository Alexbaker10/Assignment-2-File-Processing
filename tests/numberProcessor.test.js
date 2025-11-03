const { 
  calculateSum, 
  findHighest, 
  findLowest, 
  calculateAverage 
} = require('../src/numberProcessor.js');

describe('Number Processor Tests', () => {

  const testNumbers = [10, 5, 20, 15, 30];

    // --- Test for calculateSum ---
  test('should calculate the sum of all numbers', () => {
    expect(calculateSum(testNumbers)).toBe(80);
  });

    // --- Test for findHighest ---
  test('should find the highest number', () => {
    expect(findHighest(testNumbers)).toBe(30);
  });

    // --- Test for findLowest ---
  test('should find the lowest number', () => {
    expect(findLowest(testNumbers)).toBe(5);
  });

    // --- Test for calculateAverage ---
  test('should calculate the average of all numbers', () => {
    expect(calculateAverage(testNumbers)).toBe(16); // (80 / 5)
  });

    // --- Edge Case Tests ---
  describe('Edge Cases', () => {
    const emptyArray = [];

    test('should return 0 for sum of empty array', () => {
      expect(calculateSum(emptyArray)).toBe(0);
    });

    test('should return null for highest in empty array', () => {
      expect(findHighest(emptyArray)).toBe(null);
    });

    test('should return null for lowest in empty array', () => {
      expect(findLowest(emptyArray)).toBe(null);
    });

    test('should return 0 for average of empty array', () => {
      expect(calculateAverage(emptyArray)).toBe(0);
    });
    
    test('should handle arrays with negative numbers', () => {
      const negatives = [-10, -5, -20];
      expect(calculateSum(negatives)).toBe(-35);
      expect(findHighest(negatives)).toBe(-5);
      expect(findLowest(negatives)).toBe(-20);
      expect(calculateAverage(negatives)).toBeCloseTo(-11.666); // Use toBeCloseTo for decimals
    });
  });
  
});