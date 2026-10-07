import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurContribution } from './our-contribution';

describe('OurContribution', () => {
  let component: OurContribution;
  let fixture: ComponentFixture<OurContribution>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurContribution]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurContribution);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
