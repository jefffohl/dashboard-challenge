import type { BillChamber, BillType, BillStatus, VersionLabel, DocumentFormat } from './enums';
import type { MemberRef, CommitteeRef, Action, TitleSet, LinkRef } from './core';

export interface BillListItem {
  id: string;                 // "s.2164-119"
  congress: number;           // 119
  billType: BillType;         // "S"
  billNumber: number;         // 2164
  chamber: BillChamber;       // "Senate"
  titles: TitleSet;
  policyArea?: string;        // single primary policy area
  subjects?: string[];        // topical terms
  sponsor: MemberRef;
  cosponsorsCount?: number;
  committees?: CommitteeRef[];
  introducedDate: string;     // ISO
  latestAction: Action;
  status: BillStatus;
  links?: { congressGov?: string; govInfo?: string; text?: LinkRef[] };
}

export interface Bill extends BillListItem {
  summaries?: Array<{ date: string; text: string }>;
  actions: Action[];                        // full timeline
  relatedBills?: Array<{ id: string; relation: string }>;
  versions: BillVersionMeta[];              // revision history (metadata)
}

export interface BillVersionMeta {
  id: string;                // "s.2164-119-Introduced"
  label: VersionLabel;       // e.g., "Introduced"
  date: string;              // ISO
  chamber: BillChamber;
  files?: Array<{ format: DocumentFormat; url: string }>;
}

// Full text of a specific version (separate JSON)
export interface BillVersion {
  id: string;                // matches BillVersionMeta.id
  billId: string;            // "s.2164-119"
  label: VersionLabel;
  date: string;
  chamber: BillChamber;
  text: StructuredText;      // structured document tree
}

export interface StructuredText {
  sections: SectionNode[];   // top-level Titles/Sections
}

export interface SectionNode {
  id: string;                // stable per version e.g., "sec-101"
  level: 'title' | 'subtitle' | 'section' | 'subsection' | 'paragraph';
  number?: string;           // "Sec. 101", "(a)(1)(A)"
  heading?: string;          // "Short title"
  content?: string;          // plain text for this node
  children?: SectionNode[];
}

