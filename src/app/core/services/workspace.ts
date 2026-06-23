import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Workspace } from '../models/workspace.model';

@Injectable({
  providedIn: 'root'
})
export class WorkspaceService {

  private readonly STORAGE_KEY = 'active-workspace';

  private readonly workspaces: Workspace[] = [
    {
      workspaceId: 'workspace-1',
      name: 'Workspace A',
      ownerId: 1,
      createdAt: new Date(),
      members: [],
      aiConfig: {
        contentSuggestionEnabled: true,
        classificationEnabled: true
      }
    },
    {
      workspaceId: 'workspace-2',
      name: 'Workspace B',
      ownerId: 2,
      createdAt: new Date(),
      members: [],
      aiConfig: {
        contentSuggestionEnabled: true,
        classificationEnabled: true
      }
    }
  ];

  private activeWorkspaceSubject =
    new BehaviorSubject<Workspace | null>(null);

  activeWorkspace$: Observable<Workspace | null> =
    this.activeWorkspaceSubject.asObservable();

  constructor() {
    this.loadWorkspace();
  }

  getWorkspaces(): Workspace[] {
    return this.workspaces;
  }

  setActiveWorkspace(workspace: Workspace): void {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(workspace)
    );

    this.activeWorkspaceSubject.next(workspace);
  }

  getActiveWorkspace(): Workspace | null {
    return this.activeWorkspaceSubject.value;
  }

  private loadWorkspace(): void {
    const storedWorkspace =
      localStorage.getItem(this.STORAGE_KEY);

    if (storedWorkspace) {
      this.activeWorkspaceSubject.next(
        JSON.parse(storedWorkspace)
      );
    }
  }
}