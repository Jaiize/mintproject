import { Directive, ElementRef, HostListener, inject, Renderer2 } from '@angular/core';
import { VisualComponent } from '../visual.component';

@Directive({
  selector: '[askDynamicTabs]',
  standalone: true
})
export class DynamicTabsDirective {

  master = inject(VisualComponent);

  constructor() {}

  @HostListener('click', ['$event.target']) handleSwitch(event: HTMLElement){
    this.master.activeTab = event.id;
    // event.id.length < 1;
  }
  

}
