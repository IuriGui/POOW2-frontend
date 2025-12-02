import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {provideNgxMask} from 'ngx-mask';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [
    provideNgxMask()
  ]
})
export class App {
  protected readonly title = signal('TestesComAngular');
}
