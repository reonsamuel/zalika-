export enum AppStage {
  INTRO = 'INTRO',
  QUESTION = 'QUESTION',
  SUCCESS = 'SUCCESS'
}

export interface ButtonPosition {
  top: string | number;
  left: string | number;
  position: 'static' | 'absolute';
}
