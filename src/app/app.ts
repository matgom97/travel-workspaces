import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WorkspaceSwitcher } from './features/workspace/workspace-switcher/workspace-switcher';
import { PostList }
from './features/posts/post-list/post-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WorkspaceSwitcher, PostList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('travel-workspaces');
}
