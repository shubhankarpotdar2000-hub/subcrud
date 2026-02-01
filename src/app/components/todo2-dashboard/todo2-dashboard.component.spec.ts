import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todo2DashboardComponent } from './todo2-dashboard.component';

describe('Todo2DashboardComponent', () => {
  let component: Todo2DashboardComponent;
  let fixture: ComponentFixture<Todo2DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todo2DashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todo2DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
