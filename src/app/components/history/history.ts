import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryService } from '../../history';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class HistoryComponent {
  constructor(public historyService: HistoryService) {}
}