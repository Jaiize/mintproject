import { Component, OnInit, ViewChild, ElementRef, ViewContainerRef, AfterViewInit, Optional, OnDestroy, inject, TemplateRef, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, NavigationStart, RouterOutlet } from '@angular/router';
import { LoggerService } from './logger.service';
import { AppNavComponent } from './app-nav/app-nav.component';
import { ConfigService } from './Services/config.service';
import { Router } from '@angular/router';

@Component({
  selector: 'ask-root',
  standalone: true,
  imports: [CommonModule, AppNavComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  // styles: [`p {color: Red;}`],
  // providers: [LoggerService]
})

export class AppComponent implements OnInit, AfterViewInit, OnDestroy {


  @ViewChild('dynamic', { read: ViewContainerRef }) vcr!: ViewContainerRef;
  // @ViewChild('dynamic', { static: false }) temRef!: TemplateRef<CabinComponent>; // favours or Uses elementRef

  @ViewChild('freestyle', { static: true }) theName!: ElementRef



  title = 'My_app';

  Role: 'Admin' | 'User' = 'User';

  // Use @Optional() if the source of the service is missing the 'providedIn: root' 
  // or when calling a var. or func which might have issue reading. However the func called needs '?' after using the func-calling var.


  constructor(@Optional() private logger: LoggerService, private test: ConfigService, private route: Router){ }
  
  
  ngOnInit(): void {
    /*this.route.events.pipe(
      filter((event) => event instanceof NavigationStart)
    ).subscribe(
      (see) => console.log('Navigation started...')
    )
    
    this.route.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    ).subscribe(
      (see) => {console.log('Navigation Completed.')
    })*/

    // this.logger?.logg('AppComponent.ngOnInit() logg service');
    // this.theName.nativeElement.innerText = 'Check this out';
    // this.temRef.elementRef.nativeElement.innerText = "Any string you wish to display"
  
  }
  
  
  ngAfterViewInit(): void {
    // const stage = this.vcr.createComponent(CabinComponent);
    // stage.instance.numberOfRooms = 12;
  }

  ngOnDestroy(): void {
    // this.local.clear();
  }


}
