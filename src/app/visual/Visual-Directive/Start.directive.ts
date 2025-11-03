import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[askStart]',
  standalone: true
})
export class StartDirective {


  constructor(private element: ElementRef) { }

  
  @HostListener('dragstart', ['$event']) handleDragStart(event: DragEvent, eve: HTMLElement){
    event.dataTransfer?.setData('file', this.element.nativeElement)
    // event.dataTransfer?.setDragImage(eve, event.offsetX, event.offsetY) // Not tested yet!
  }

  @HostListener('dragend', ['$event']) handleDragEnd(event: DragEvent){
    event.preventDefault();
  }

}
