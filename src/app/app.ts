import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignalsView as SignalsViewComponent } from './signals-view/signals-view';
import { TabView } from './views/tab-view/tab-view';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SignalsViewComponent, TabView],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {
  protected title = 'signals';
}
