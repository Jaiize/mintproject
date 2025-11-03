import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ConfigService } from './Services/config.service';
import { testConfigToken } from './Services/testConfig.service';
import { HttpClient, HttpHandler } from '@angular/common/http';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';


describe('AppComponent', () => {
  
  //NOT COMPLETED
  
  // const fakeActivatedRoute = {
  //   snapshot: { data: {...} }  
  // } as ActivatedRoute

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, NoopAnimationsModule, RouterTestingModule],
      providers: [
        ConfigService,
        HttpClient,
        HttpHandler,

        // {
        //   provide: ActivatedRoute,
        //   useValue: fakeActivatedRoute
        // },

        {
          provide: testConfigToken,
          useValue: {title: "New Home"}
        }
      
      ]
    }).compileComponents();
    
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'My_app' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('My_app');
  });
/*
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, My_app');
  });
  */
});
