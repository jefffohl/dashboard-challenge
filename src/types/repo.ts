import type { BillListItem, Bill, BillVersion } from './bill';
import type { ComparisonResult } from './compare';

export interface DataRepository {
  listBills(): Promise<BillListItem[]>;
  getBill(billId: string): Promise<Bill>;
  getBillVersion(versionId: string): Promise<BillVersion>;
  getComparison(
    billId: string,
    leftVersionId: string,
    rightVersionId: string
  ): Promise<ComparisonResult>;
}

// Minimal file-based implementation (fetch from /public/data/*.json)
export function makeJsonRepo(baseUrl = '/data'): DataRepository {
  const fetchJson = async <T>(path: string) => {
    const res = await fetch(`${baseUrl}${path}`);
    if (!res.ok) throw new Error(`Failed to load ${path}`);
    return (await res.json()) as T;
  };
  return {
    listBills: () => fetchJson<BillListItem[]>('/index.json'),
    getBill: (billId) => fetchJson<Bill>(`/bills/${billId}/bill.json`),
    getBillVersion: (versionId) =>
      fetchJson<BillVersion>(`/versions/${versionId}.json`),
    getComparison: (billId, left, right) =>
      fetchJson<ComparisonResult>(
        `/comparisons/${billId}/${left}__${right}.json`
      ),
  };
}
