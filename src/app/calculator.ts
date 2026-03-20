import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CalculatorService {

  calculate(a: number, b: number, op: string): number {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 0;
      default: return 0;
    }
  }
}