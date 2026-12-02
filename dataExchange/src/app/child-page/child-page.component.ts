import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-child-page',
  standalone: true,
  imports: [],
  templateUrl: './child-page.component.html',
})
export class ChildPageComponent {
  @Output() messageEvent = new EventEmitter<string>();

  sendMessage() {
    this.messageEvent.emit('Hello Parent! Data Child se aaya hai.');
  }
}
