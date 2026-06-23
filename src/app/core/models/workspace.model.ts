import { WorkspaceMember } from './workspace-member.model';
import { AIConfig } from './ai-config.model';

export interface Workspace {
  workspaceId: string;
  name: string;
  ownerId: number;
  members: WorkspaceMember[];
  createdAt: Date;
  aiConfig: AIConfig;
}