import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarruselPrincipal } from './carrusel-principal';

describe('CarruselPrincipal', () => {
  let component: CarruselPrincipal;
  let fixture: ComponentFixture<CarruselPrincipal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarruselPrincipal],
    }).compileComponents();

    fixture = TestBed.createComponent(CarruselPrincipal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
