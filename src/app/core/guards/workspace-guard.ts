import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { WorkspaceService } from '../services/workspace';

export const workspaceGuard: CanActivateFn = () => {

  const workspaceService =
    inject(WorkspaceService);

  const router =
    inject(Router);

  const workspace =
    workspaceService.getActiveWorkspace();

  if (!workspace) {
    router.navigate(['/']);
    return false;
  }

  return true;
};