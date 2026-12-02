import { Component } from '@angular/core';
import { ChildPageComponent } from '../child-page/child-page.component';

@Component({
  selector: 'app-parent-page',
  standalone: true,
  imports: [ChildPageComponent],
  templateUrl: './parent-page.component.html',
})
export class ParentPageComponent {
  parentMessage = '';

  receiveMessage(message: string) {
    this.parentMessage = message;
  }
}
