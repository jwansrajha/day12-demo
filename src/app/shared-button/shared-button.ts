
import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-shared-button',
  standalone: true,
  imports: [],
  templateUrl: './shared-button.html',
  styleUrl: './shared-button.css'
})
export class SharedButton {

  @Input() backgroundColor = '#9b7be0';
  @Input() textColor = '#ffffff';
  @Input() disabled = false;

  @Output() pressed = new EventEmitter<void>();

  handleClick(): void {
    this.pressed.emit();
  }
}
