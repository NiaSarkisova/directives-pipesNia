import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { HighlightPipe } from './highlight-pipe';
import { SortPipe } from './sort-pipe';
import { PermissionDirective } from './permission';
import { MouseDirective } from './mouse';
import { ThemeDirective } from './theme';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgFor, MouseDirective, PermissionDirective, SortPipe, HighlightPipe, ThemeDirective],
  templateUrl: './app.html',
  styles: [`
    mark {
      background-color: #facc15;
      color: #111;
      border-radius: 3px;
      padding: 0 2px;
    }
  `]
})
export class App {
  // Task 1
  currentTheme: 'light' | 'dark' = 'light';
  toggle(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
  }

  // Task 3
  currentRole = 'guest';

  // Task 4
  direction: 'asc' | 'desc' = 'asc';
  numbers = [42, 7, 19, 3, 88, 15];
  words = ['ბანანი', 'ვაშლი', 'მანგო', 'ატამი'];

  // Task 5
  searchTerm = '';
  items = [
    'Angular არის JavaScript-ის framework',
    'Angular-ში pipe-ები ძლიერი ინსტრუმენტია',
    'Directive-ები DOM-ს მართავენ Angular-ში',
    'TypeScript გამოიყენება Angular პროექტებში',
    'Angular CLI საშუალებას გვაძლევს სწრაფად ვმუშაოთ'
  ];
}