import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Todo1DashboardComponent } from './components/todo1-dashboard/todo1-dashboard.component';
import { Todo1FormComponent } from './components/todo1-form/todo1-form.component';
import { Todo1ListComponent } from './components/todo1-list/todo1-list.component';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { Todo2DashboardComponent } from './components/todo2-dashboard/todo2-dashboard.component';
import { Todo2FormComponent } from './components/todo2-form/todo2-form.component';
import { Todo2ListComponent } from './components/todo2-list/todo2-list.component';
import { Todocrud2DashboardComponent } from './components/todocrud2/todocrud2-dashboard/todocrud2-dashboard.component';
import { Todocrud2FormComponent } from './components/todocrud2/todocrud2-form/todocrud2-form.component';
import { Todocrud2ListComponent } from './components/todocrud2/todocrud2-list/todocrud2-list.component';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { GetconfirmComponent } from './components/getconfirm/getconfirm.component';
import { StudentDashboardComponent } from './components/getconfirm/studentcrud/student-dashboard/student-dashboard.component';
import { StudentFormComponent } from './components/getconfirm/studentcrud/student-form/student-form.component';
import { StudentListComponent } from './components/getconfirm/studentcrud/student-list/student-list.component';
import { CardDashboardComponent } from './components/cardcrud/card-dashboard/card-dashboard.component';
import { CardFormComponent } from './components/cardcrud/card-form/card-form.component';
import { CardListComponent } from './components/cardcrud/card-list/card-list.component';
import { ProductDashboardComponent } from './components/productcrud/product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './components/productcrud/product-form/product-form.component';
import { ProductListComponent } from './components/productcrud/product-list/product-list.component';

@NgModule({
  declarations: [
    AppComponent,
    Todo1DashboardComponent,
    Todo1FormComponent,
    Todo1ListComponent,
    Todo2DashboardComponent,
    Todo2FormComponent,
    Todo2ListComponent,
    Todocrud2DashboardComponent,
    Todocrud2FormComponent,
    Todocrud2ListComponent,
    GetconfirmComponent,
    StudentDashboardComponent,
    StudentFormComponent,
    StudentListComponent,
    CardDashboardComponent,
    CardFormComponent,
    CardListComponent,
    ProductDashboardComponent,
    ProductFormComponent,
    ProductListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
