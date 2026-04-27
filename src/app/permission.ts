import { Directive, Input, OnChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({ selector: '[appPermission]', standalone: true })
export class PermissionDirective implements OnChanges {
  @Input('appPermission') requiredRole!: string;
  @Input('appPermissionFor') currentRole!: string;

  constructor(
    private templateRef: TemplateRef<unknown>,
    private viewContainer: ViewContainerRef
  ) {}

  ngOnChanges(): void {
    if (this.currentRole === this.requiredRole) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}