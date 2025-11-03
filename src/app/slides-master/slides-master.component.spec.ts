import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlidesMasterComponent } from './slides-master.component';

describe('SlidesMasterComponent', () => {
  let component: SlidesMasterComponent;
  let fixture: ComponentFixture<SlidesMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlidesMasterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SlidesMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
