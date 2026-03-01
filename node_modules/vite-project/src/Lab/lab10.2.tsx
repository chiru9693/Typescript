
interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}


const calculator: Calculator = {
  add(a: number, b: number): number {
    return a + b;
  },

  multiply(a: number, b: number): number {
    return a * b;
  }
};


console.log("Addition:", calculator.add(5, 3));        
console.log("Multiplication:", calculator.multiply(5, 3)); 
