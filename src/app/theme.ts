import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({ selector: '[appTheme]', standalone: true })
export class ThemeDirective implements OnChanges {
  @Input('appTheme') theme: 'light' | 'dark' = 'light';

  private themes = {
    light: { background: '#ffffff', color: '#111111' },
    dark:  { background: '#1a1a1a', color: '#f0f0f0' }
  };

  constructor(private el: ElementRef) {}

  ngOnChanges(): void {
    const { background, color } = this.themes[this.theme] ?? this.themes.light;
    Object.assign(this.el.nativeElement.style, {
      background,
      color,
      transition: 'background 0.3s, color 0.3s',
      padding: '1rem',
      borderRadius: '8px'
    });
  }
}