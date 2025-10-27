import { create } from 'zustand';
import type { BillListItem, Bill, BillVersion } from '../types/bill';
import type { ComparisonResult } from '../types/compare';
import type { DataRepository } from '../types/repo';
import { makeJsonRepo } from '../types/repo';

interface BillStore {
  bills: BillListItem[];
  selectedBill: Bill | null;
  selectedVersions: [BillVersion | null, BillVersion | null];
  comparison: ComparisonResult | null;
  loading: boolean;
  error: string | null;
  repository: DataRepository;

  // Actions
  loadBills: () => Promise<void>;
  loadBill: (billId: string) => Promise<void>;
  loadVersions: (leftId: string, rightId: string) => Promise<void>;
  loadComparison: (
    billId: string,
    leftId: string,
    rightId: string
  ) => Promise<void>;
  clearComparison: () => void;
}

export const useBillStore = create<BillStore>((set, get) => ({
  bills: [],
  selectedBill: null,
  selectedVersions: [null, null],
  comparison: null,
  loading: false,
  error: null,
  repository: makeJsonRepo(),

  loadBills: async () => {
    set({ loading: true, error: null });
    try {
      const bills = await get().repository.listBills();
      set({ bills, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load bills',
        loading: false,
      });
    }
  },

  loadBill: async (billId: string) => {
    set({ loading: true, error: null });
    try {
      const bill = await get().repository.getBill(billId);
      set({ selectedBill: bill, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load bill',
        loading: false,
      });
    }
  },

  loadVersions: async (leftId: string, rightId: string) => {
    set({ loading: true, error: null });
    try {
      const [left, right] = await Promise.all([
        get().repository.getBillVersion(leftId),
        get().repository.getBillVersion(rightId),
      ]);
      set({ selectedVersions: [left, right], loading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : 'Failed to load versions',
        loading: false,
      });
    }
  },

  loadComparison: async (billId: string, leftId: string, rightId: string) => {
    set({ loading: true, error: null });
    try {
      const comparison = await get().repository.getComparison(
        billId,
        leftId,
        rightId
      );
      set({ comparison, loading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : 'Failed to load comparison',
        loading: false,
      });
    }
  },

  clearComparison: () => {
    set({ comparison: null, selectedVersions: [null, null] });
  },
}));
