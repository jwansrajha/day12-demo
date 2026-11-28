import { Component, OnInit, OnDestroy } from '@angular/core';
import { SharedButton } from '../shared-button/shared-button';

@Component({
  imports: [SharedButton],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student implements OnInit, OnDestroy {

studentName = 'Jwan';
major = 'Computer Science';
grade = 90;
isDisabled = false;


increaseGrade(): void {
  if (this.grade < 100) {
    this.grade = this.grade + 1;
  }
}


constructor() {
  console.log('1. Constructor: Component created');
}

ngOnInit(): void {
  console.log('2. ngOnInit: Component initialized');
}

ngOnDestroy(): void {
  console.log('3. ngOnDestroy: Component destroyed');
}



}
