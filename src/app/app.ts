import { Component } from '@angular/core';
import { Student } from './student/student';
import { SharedButton } from './shared-button/shared-button';

@Component({
  selector: 'app-root',
  imports: [Student,SharedButton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


showStudent = true;

toggleStudent(): void {
  this.showStudent = !this.showStudent;
}


}