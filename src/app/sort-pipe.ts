import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'sort', standalone: true })
export class SortPipe implements PipeTransform {
  transform<T>(array: T[], direction: 'asc' | 'desc' = 'asc'): T[] {
    if (!Array.isArray(array)) return array;
    return [...array].sort((a, b) => {
      if (a < b) return direction === 'asc' ? -1 : 1;
      if (a > b) return direction === 'asc' ?  1 : -1;
      return 0;
    });
  }
}