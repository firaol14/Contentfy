export interface Project {
  id: string;
  name: string;
  lastEdited: string;
  tags?: string[];
  remixes?: number;
  isCommunity?: boolean;
}
