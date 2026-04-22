import { TestBed } from '@angular/core/testing';
import { Evenement } from '../model/evenement.model';



describe('Evenement', () => {
  let service: Evenement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Evenement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
