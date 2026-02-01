import { Injectable } from '@angular/core';
import { Istudent } from '../consts/student';
import { Observable, of, Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class StudentService {

studentArr: Array<Istudent> = [{
  fname : 'jhon',
  lname : 'doe',
  email : 'jh@gmail.colm',
  contact: 98776767565,
  stdId : '97sdf'

}]

private editstudentsub$ : Subject<Istudent> = new Subject<Istudent>()
editstudentObs$ : Observable<Istudent> = this.editstudentsub$.asObservable()
  constructor() { }

  getstudents() : Observable<Istudent[  ]>{
    return of(this.studentArr)
  }

  addstd(std : Istudent){
  return of(std)
  }

  removestd(id : string){
    let getIndex = this.studentArr.findIndex(t =>t.stdId ===id)
    let stdArr = this.studentArr.splice(getIndex, 1)
    return of(this.studentArr[0])
  }

  getEditstd(std : Istudent){
    this.editstudentsub$.next(std)
  }


  onUpdate(std : Istudent){
    let getIndex = this.studentArr.findIndex(a =>a.stdId === std.stdId)
    this.studentArr[getIndex] = std
  }

 
}
