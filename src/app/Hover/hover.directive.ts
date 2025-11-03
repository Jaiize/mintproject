import { Directive, ElementRef, HostListener, inject, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[askHover]',
  standalone: true
})

export class HoverDirective implements OnInit {

  @Input() askHover: string = 'steelblue';
  
  constructor(private element: ElementRef, private render: Renderer2) {
  }

  ngOnInit(): void {
    this.element.nativeElement.style.backgroundColor = this.askHover
  }
  
  @HostListener('mouseenter') OnMouseEnter(){
    this.render.setStyle(this.element.nativeElement, 'backgroundColor', 'grey')
  }
  
  @HostListener('mouseleave') OnMouseLeave(){
    this.render.setStyle(this.element.nativeElement, 'backgroundColor', 'white')
  }
  
  // Works
  // @HostListener('click') clickMe(){
  //  this.render.setStyle(this.element.nativeElement, 'font-size', '0.5rem')
  // }
  

  /*
  @HostListener('click', ['$event.target'])
  clicking(target: HTMLElement){
    if(target.tagName === 'button'){
      // do this
    }    
  }*/
  
  



}
