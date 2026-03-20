import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CalculatorService } from '../../calculator';
import { HistoryService } from '../../history';
import { HistoryComponent } from '../history/history';@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [FormsModule, CommonModule, HistoryComponent],
  templateUrl: './calculator.html',
  styleUrls: ['./calculator.css']
})
export class CalculatorComponent {
  a: number = 0;
  b: number = 0;
  op: string = '+';
  result: number | null = null;

  constructor(
    private calcService: CalculatorService,
    private historyService: HistoryService
  ) {}

  calculate() {
    this.result = this.calcService.calculate(this.a, this.b, this.op);
    this.historyService.add(`${this.a} ${this.op} ${this.b} = ${this.result}`);
  }
}