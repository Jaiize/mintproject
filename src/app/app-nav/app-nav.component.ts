import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  Renderer2,
  ViewChild,
  ViewContainerRef,
} from "@angular/core";
import { BreakpointObserver, Breakpoints } from "@angular/cdk/layout";
import { AsyncPipe } from "@angular/common";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatButtonModule } from "@angular/material/button";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatListModule } from "@angular/material/list";
import { MatIconModule } from "@angular/material/icon";
import { Observable } from "rxjs";
import { map, shareReplay } from "rxjs/operators";
import { NavigationStart, Router, RouterOutlet } from "@angular/router";
import { RouterLink } from "@angular/router";
import { MatBadge, MatBadgeModule } from "@angular/material/badge";
import { GlobalSessionStorage } from "../session.stotage";
import { CommonModule } from "@angular/common";

@Component({
  selector: "ask-app-nav",
  templateUrl: "./app-nav.component.html",
  styleUrl: "./app-nav.component.scss",
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    AsyncPipe,
    RouterOutlet,
    RouterLink,
    MatBadgeModule,
    CommonModule
  ],
})
export class AppNavComponent implements AfterViewInit {
  private breakpointObserver = inject(BreakpointObserver);
  @ViewChild("topper") topper!: ElementRef;
  path!: string;
  hideTopScroller: boolean = true;
  displayTop: boolean = false;

  constructor(
    private GBsession: GlobalSessionStorage,
    private route: Router,
    private render: Renderer2
  ) { }

  ngAfterViewInit(): void {

    if(typeof document !== 'undefined'){

      const side = document.querySelector('mat-sidenav-content');
      // side?.addEventListener('scrollend', (eve) => {
      //   this.path = window.location.pathname;
      //   const scroll = side.scrollLeft.toString() + ',' + side.scrollTop.toString();
      //   this.GBsession.set(this.path, scroll);
      // });

      // this.route.events.subscribe((event) => {
      //   if(event instanceof NavigationStart){
      //     if(event.navigationTrigger === 'popstate'){
      //       const location = this.GBsession.get(this.path)?.split(',');
      //       if(location){
      //         setTimeout(() => {
      //           side?.scrollTo({
      //             left: parseInt(location![0]), top: parseInt(location![1]), behavior: 'smooth'
      //           })
      //         }, 300);
      //       }
      //     }
      //   }
      // })
      
      const top = this.topper.nativeElement as HTMLElement;
      const height = side?.scrollHeight;
      top.style.display = 'none';

      /**
       * From window.location:
       * href: http://localhost:4200/login
       * protocol: http:
       * hostname: localhost
       * host: localhost:4200
       * port: 4200
       * pathname: /login
       * hash: 
       * search: 
       * origin: http://localhost:4200
      **/
      
      side?.addEventListener('scroll', () => {
        if(side!.scrollTop >= height! / 2){
          top.style.display = 'inline-flex';
          this.displayTop = true;
        }else{
          top.style.display = 'none';
          this.displayTop = false;
        }
        
      })
      
    }


  }

  scroller() {
    if(typeof document !== 'undefined'){
      const side = document.querySelector('mat-sidenav-content');
      side?.scrollTo({left: 0, top: 0, behavior: 'smooth'})
    }
    
  }

  isHandset$: Observable<boolean> = this.breakpointObserver
    .observe(Breakpoints.Handset)
    .pipe(
      map((result) => result.matches),
      shareReplay()
    );

  message: string = "";
  action() {
    this.message = "Hi";
  }
}
