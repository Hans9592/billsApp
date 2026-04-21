import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillsForm } from './bills-form';

describe('BillsForm', () => {
  let component: BillsForm;
  let fixture: ComponentFixture<BillsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillsForm],
    }).compileComponents();

    fixture = TestBed.createComponent(BillsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
