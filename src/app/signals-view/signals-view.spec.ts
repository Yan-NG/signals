import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalsView } from './signals-view';

describe('SignalsView', () => {
  let component: SignalsView;
  let fixture: ComponentFixture<SignalsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalsView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
