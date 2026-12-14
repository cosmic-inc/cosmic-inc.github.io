export type AppPlatform = 'mobile' | 'tv' | 'web' | 'universal';

export type AppIconType =
  | 'gamepad'
  | 'layers'
  | 'terminal'
  | 'sparkles'
  | 'rocket'
  | 'globe';

export interface CosmicApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  version: string;
  platform: AppPlatform;
  accentColor: string;
  iconType: AppIconType;
  iconUrl?: string;
  githubReleaseUrl: string;
  liveUrl?: string;
  fileSize?: string;
  releaseNotes: string[];
  featured?: boolean;
  updatedAt: string;
}
