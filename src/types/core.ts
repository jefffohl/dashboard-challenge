export interface LinkRef {
  label: string;
  url: string;
}

export interface MemberRef {
  bioguideId?: string;
  name: string;         // e.g., "Sen. Smith, John"
  party?: 'D' | 'R' | 'I' | 'Other';
  state?: string;       // e.g., "CA"
}

export interface CommitteeRef {
  code?: string;        // e.g., "SSJU"
  name: string;         // e.g., "Senate Judiciary"
}

export interface Action {
  date: string;         // ISO date
  chamber?: string;    // House or Senate
  text: string;         // official action text
  links?: LinkRef[];
}

export interface TitleSet {
  official: string;
  short?: string;
  popular?: string[];
}

