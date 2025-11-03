import { ElementRef, Inject, Renderer2 } from '@angular/core';
import { HoverDirective } from './hover.directive';

describe('HoverDirective', () => {
  it('should create an instance', () => {
    const directive = new HoverDirective(Inject(ElementRef).nativeElement, Inject(Renderer2));
    expect(directive).toBeTruthy();
  });
});
