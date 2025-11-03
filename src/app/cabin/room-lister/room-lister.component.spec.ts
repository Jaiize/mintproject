import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomListerComponent } from './room-lister.component';

describe('RoomListerComponent', () => {
  let component: RoomListerComponent;
  let fixture: ComponentFixture<RoomListerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomListerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomListerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
