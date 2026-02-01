import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todocrud2FormComponent } from './todocrud2-form.component';

describe('Todocrud2FormComponent', () => {
  let component: Todocrud2FormComponent;
  let fixture: ComponentFixture<Todocrud2FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todocrud2FormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todocrud2FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
