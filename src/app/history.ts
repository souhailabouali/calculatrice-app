import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private operations: string[] = [];

  add(operation: string) {
    this.operations.unshift(operation);
  }

  getAll() {
    return this.operations;
  }

  clear() {
    this.operations = [];
  }
}