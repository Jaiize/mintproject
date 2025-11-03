import { TestBed } from '@angular/core/testing';
import { InitialiseService } from './initialise.service';
import { HttpClient, HttpHandler } from '@angular/common/http';

describe('InitialiseService', () => {
  let service: InitialiseService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [HttpClient, HttpHandler]
    });
    service = TestBed.inject(InitialiseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  
});
