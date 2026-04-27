import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({ selector: '[appMouse]', standalone: true })
export class MouseDirective {
  constructor(private el: ElementRef) {}

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const rect = this.el.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    this.el.nativeElement.style.background =
      `radial-gradient(circle at ${x}% ${y}%, #6c63ff, #3b82f6, #0ea5e9)`;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.style.transition = 'background 0.1s ease';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.background = '';
  }
}