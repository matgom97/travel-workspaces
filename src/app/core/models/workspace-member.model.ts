export interface WorkspaceMember {
  userId: number;
  name: string;
  role: 'OWNER' | 'ADMIN' | 'EDITOR' | 'VIEWER';
}