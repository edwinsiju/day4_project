import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cdetails } from './cdetails';

describe('Cdetails', () => {
  let component: Cdetails;
  let fixture: ComponentFixture<Cdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cdetails],
    }).compileComponents();

    fixture = TestBed.createComponent(Cdetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
