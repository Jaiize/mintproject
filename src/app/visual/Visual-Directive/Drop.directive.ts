import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[askDrop]',
  standalone: true
})
export class DropDirective {

  constructor() { }

  @HostListener('dragover', ['$event']) handleDragover(event: DragEvent){
    event.preventDefault();
  }

  @HostListener('drop', ['$event']) handleDrop(event: DragEvent, eve?: HTMLElement){
    event.preventDefault();
    const data = event.dataTransfer?.getData('file');
    console.log('Dropped!', data);

    // const id = event.dataTransfer?.getData('image');
    // eve?.appendChild(document.getElementById(id));

  }

}


// ┌─────────┬─────┬─────┐
// │ (index) │  a  │  b  │
// ├─────────┼─────┼─────┤
// │    0    │  1  │ 'Y' │
// │    1    │ 'Z' │  2  │
// └─────────┴─────┴─────┘