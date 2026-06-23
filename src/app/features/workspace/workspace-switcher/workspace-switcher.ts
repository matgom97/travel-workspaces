import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Workspace } from '../../../core/models/workspace.model';
import { WorkspaceService } from '../../../core/services/workspace';

@Component({
  selector: 'app-workspace-switcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './workspace-switcher.html',
  styleUrl: './workspace-switcher.scss'
})
export class WorkspaceSwitcher {

  workspaces: Workspace[] = [];

  constructor(
    private readonly workspaceService: WorkspaceService
  ) {
    this.workspaces =
      this.workspaceService.getWorkspaces();
  }

  selectWorkspace(workspace: Workspace): void {
    this.workspaceService.setActiveWorkspace(
      workspace
    );
  }
}