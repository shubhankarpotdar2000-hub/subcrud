import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todocrud2ListComponent } from './todocrud2-list.component';

describe('Todocrud2ListComponent', () => {
  let component: Todocrud2ListComponent;
  let fixture: ComponentFixture<Todocrud2ListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todocrud2ListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todocrud2ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
