import type {
  ChangeType,
  AlignmentStatus,
  ChangeTag,
  NoteGrounding,
  SourceType,
} from './enums';

export interface ComparisonResult {
  id: string; // "s.2164-119__Introduced_vs_Reported"
  billId: string;
  leftVersionId: string;
  rightVersionId: string;
  alignment: AlignmentLink[]; // how sections are matched/missing
  changes: ChangeEvent[]; // granular change events with AI notes
  summary?: ComparisonSummary; // optional rollup counts/tags
}

export interface AlignmentLink {
  leftSectionId?: string;
  rightSectionId?: string;
  status: AlignmentStatus;
  similarity?: number; // 0..1 (if aligned via semantics)
}

export interface ChangeEvent {
  id: string;
  type: ChangeType; // add/remove/modify
  tags?: ChangeTag[]; // e.g., ['Funding','EffectiveDate']
  location: ChangeLocation; // precise spot(s)
  oldText?: string; // for remove/modify
  newText?: string; // for add/modify
  aiNote?: ChangeNote; // grounded, cited annotation
}

export interface ChangeLocation {
  left?: SectionRef; // where change was in left (if any)
  right?: SectionRef; // where change is in right (if any)
}

export interface SectionRef {
  versionId: string;
  sectionId?: string;
  path?: string[]; // ['Title I','Sec. 101','(a)']
  span?: TextSpan; // offsets into content (optional)
}

export interface TextSpan {
  startOffset: number;
  endOffset: number;
  quote?: string; // exact text used for grounding
}

export interface ChangeNote {
  summary: string; // concise, neutral description
  detail?: string; // optional elaboration
  citations: Citation[]; // pinpoint quotes/locations
  confidence: number; // 0..1
  grounding: NoteGrounding; // what sources the note used
  sources?: SourceRef[]; // urls to text/report/etc.
}

export interface Citation {
  versionId: string;
  sectionId?: string;
  span?: TextSpan;
}

export interface SourceRef {
  type: SourceType;
  label: string;
  url?: string;
}

export interface ComparisonSummary {
  counts: {
    totalChanges: number;
    add: number;
    remove: number;
    modify: number;
  };
  byTag?: Array<{ tag: ChangeTag; count: number }>;
}
