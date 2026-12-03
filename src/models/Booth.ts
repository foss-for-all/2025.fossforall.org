export interface BoothSpeaker {
  code: string;
  name: string;
  biography: string | null;
  avatar_url: string;
}

export interface BoothGravatarHash {
  code: string;
  hash: string;
}

export interface Booth {
  code: string;
  title: string;
  abstract: string;
  description: string;
  logo?: string | null;
  speakerDetails?: BoothSpeaker[];
  gravatarHashes?: BoothGravatarHash[];
}
