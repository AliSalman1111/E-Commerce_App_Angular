import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllOrdersComponant } from './all-orders.componant';

describe('AllOrdersComponant', () => {
  let component: AllOrdersComponant;
  let fixture: ComponentFixture<AllOrdersComponant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllOrdersComponant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllOrdersComponant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
