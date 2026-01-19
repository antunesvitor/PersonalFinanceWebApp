import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthExpenseChart } from './month-expense-chart';

describe('MonthExpenseChart', () => {
  let component: MonthExpenseChart;
  let fixture: ComponentFixture<MonthExpenseChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MonthExpenseChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthExpenseChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
