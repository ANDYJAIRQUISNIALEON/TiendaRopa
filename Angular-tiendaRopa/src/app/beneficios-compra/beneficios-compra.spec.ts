import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeneficiosCompra } from './beneficios-compra';

describe('BeneficiosCompra', () => {
  let component: BeneficiosCompra;
  let fixture: ComponentFixture<BeneficiosCompra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeneficiosCompra],
    }).compileComponents();

    fixture = TestBed.createComponent(BeneficiosCompra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
