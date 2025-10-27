export type BillChamber = 'House' | 'Senate';

export type BillType =
  | 'HR' | 'HRES' | 'HJRES' | 'HCONRES'
  | 'S'  | 'SRES' | 'SJRES' | 'SCONRES';

export type VersionLabel =
  | 'Introduced' | 'Reported' | 'Engrossed' | 'Passed'
  | 'Conference' | 'Enrolled' | 'PublicLaw' | 'Other';

export type DocumentFormat = 'pdf' | 'txt' | 'xml' | 'html';

export type BillStatus =
  | 'Introduced' | 'Reported' | 'PassedHouse' | 'PassedSenate'
  | 'ToPresident' | 'BecameLaw' | 'Failed' | 'Other';

export type ChangeType = 'add' | 'remove' | 'modify';

export type AlignmentStatus = 'aligned' | 'left_only' | 'right_only';

export type ChangeTag =
  | 'Funding' | 'Penalty' | 'Definition' | 'Eligibility'
  | 'EffectiveDate' | 'Authority' | 'Jurisdiction' | 'Technical';

export type NoteGrounding = 'bill_text_only' | 'bill_text_plus_summary' | 'external_cited';

export type SourceType = 'bill' | 'committee_report' | 'usc' | 'external';

