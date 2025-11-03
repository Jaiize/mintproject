import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CabinComponent } from './cabin.component';
import { masterAppConfig } from '../AppConfig/appconfig.service';
import { HttpClient, HttpHandler } from '@angular/common/http';
import { testConfigToken } from '../Services/testConfig.service';

describe('CabinComponent', () => {
  let component: CabinComponent;
  let fixture: ComponentFixture<CabinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CabinComponent],
      providers: [
        HttpClient,
        HttpHandler,
        {
          provide: masterAppConfig,
          useValue: {apiEndpoint: "http://localhost:8080/api/v1"}
        },
        {
          provide: testConfigToken,
          useValue: {title: "Home"}
        }
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CabinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
