import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todocrud2DashboardComponent } from './todocrud2-dashboard.component';

describe('Todocrud2DashboardComponent', () => {
  let component: Todocrud2DashboardComponent;
  let fixture: ComponentFixture<Todocrud2DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todocrud2DashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todocrud2DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
