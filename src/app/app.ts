import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WorkspaceSwitcher } from './features/workspace/workspace-switcher/workspace-switcher';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WorkspaceSwitcher],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('travel-workspaces');
}
