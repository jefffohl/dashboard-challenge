import { useEffect, useState, useMemo } from 'react';
import { useBillStore } from '../store/billStore';
import { useNavigate, Link } from 'react-router-dom';
import type { BillListItem } from '../types/bill';
import {
  Grid,
  List,
  ChevronDown,
  Search,
  X,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

function BillCard({
  bill,
  isSelected,
  onToggle,
}: {
  bill: BillListItem;
  isSelected: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`block bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-all border-2 p-6 cursor-pointer ${
        isSelected
          ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20 border-l-8 border-l-blue-600 dark:border-l-blue-400'
          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
      }`}
      onClick={(e) => {
        e.preventDefault();
        onToggle();
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-start gap-2 mb-2">
            <div
              className={`mt-1 ${
                isSelected
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-400 dark:text-gray-500'
              }`}
            >
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {bill.billType} {bill.billNumber}
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {bill.titles.official}
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            {bill.subjects?.slice(0, 3).map((subject) => (
              <span
                key={subject}
                className="px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded"
              >
                {subject}
              </span>
            ))}
          </div>
          <Link
            to={`/bills/${bill.id}`}
            onClick={(e) => e.stopPropagation()}
            className="mt-3 inline-flex items-center gap-1 px-3 py-1.5 border border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-md text-xs font-medium transition-colors"
          >
            View Details
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="ml-4 text-right">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {bill.chamber}
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            {bill.introducedDate}
          </div>
        </div>
      </div>
    </div>
  );
}

function BillListItem({
  bill,
  isSelected,
  onToggle,
}: {
  bill: BillListItem;
  isSelected: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      onClick={(e) => {
        e.preventDefault();
        onToggle();
      }}
      className={`block bg-white dark:bg-gray-800 border-b-2 last:border-b-0 transition-colors px-6 py-4 cursor-pointer ${
        isSelected
          ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20 border-l-8 border-l-blue-600 dark:border-l-blue-400'
          : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <div
              className={`${
                isSelected
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-400 dark:text-gray-500'
              }`}
            >
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              {bill.billType} {bill.billNumber}
            </h3>
            <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-300">
              {bill.chamber}
            </span>
            <span className="text-xs px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
              {bill.policyArea}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {bill.titles.official}
          </p>
          <div className="flex flex-wrap gap-1 text-xs text-gray-500 dark:text-gray-400">
            <span>{bill.introducedDate}</span>
            <span>•</span>
            <span>{bill.sponsor.name}</span>
            {bill.cosponsorsCount && (
              <>
                <span>•</span>
                <span>{bill.cosponsorsCount} cosponsors</span>
              </>
            )}
          </div>
        </div>
        <div className="ml-4 text-right flex flex-col items-end gap-2">
          <div
            className={`text-xs px-2 py-1 rounded ${
              bill.status === 'Reported'
                ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                : bill.status === 'Introduced'
                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {bill.status}
          </div>
          <Link
            to={`/bills/${bill.id}`}
            onClick={(e) => e.stopPropagation()}
            className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-md text-xs font-medium flex items-center gap-1 transition-colors"
          >
            View Details
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ListView() {
  const navigate = useNavigate();
  const { bills, loading, error, loadBills } = useBillStore();
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [searchQuery, setSearchQuery] = useState('');
  const [chamberFilter, setChamberFilter] = useState<string>('all');
  const [policyAreaFilter, setPolicyAreaFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'number' | 'title'>('date');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBills, setSelectedBills] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadBills();
  }, [loadBills]);

  // Get unique values for filters
  const policyAreas = useMemo(() => {
    const areas = new Set(bills.map((b) => b.policyArea).filter(Boolean));
    return Array.from(areas).sort();
  }, [bills]);

  // Filter and sort bills
  const filteredBills = useMemo(() => {
    let result = bills;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (bill) =>
          bill.titles.official.toLowerCase().includes(query) ||
          bill.titles.short?.toLowerCase().includes(query) ||
          bill.billNumber.toString().includes(query) ||
          bill.subjects?.some((s) => s.toLowerCase().includes(query))
      );
    }

    // Chamber filter
    if (chamberFilter !== 'all') {
      result = result.filter((bill) => bill.chamber === chamberFilter);
    }

    // Policy area filter
    if (policyAreaFilter !== 'all') {
      result = result.filter((bill) => bill.policyArea === policyAreaFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter((bill) => bill.status === statusFilter);
    }

    // Sort
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return b.introducedDate.localeCompare(a.introducedDate);
        case 'number':
          return b.billNumber - a.billNumber;
        case 'title':
          return (a.titles.short || a.titles.official).localeCompare(
            b.titles.short || b.titles.official
          );
        default:
          return 0;
      }
    });

    return result;
  }, [
    bills,
    searchQuery,
    chamberFilter,
    policyAreaFilter,
    statusFilter,
    sortBy,
  ]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">Loading bills...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }

  const handleToggleSelection = (billId: string) => {
    setSelectedBills((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(billId)) {
        newSet.delete(billId);
      } else if (newSet.size < 2) {
        newSet.add(billId);
      }
      return newSet;
    });
  };

  const handleCompare = () => {
    const selected = Array.from(selectedBills);
    if (selected.length === 2) {
      // Navigate to a comparison route for comparing different bills
      // For now, we'll need to determine what comparison makes sense
      navigate(`/compare/${selected[0]}/with/${selected[1]}`);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Congressional Bills
        </h1>
        <div className="flex items-center gap-2 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode('card')}
            className={`p-2 transition-colors ${
              viewMode === 'card'
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
            aria-label="Card view"
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 transition-colors ${
              viewMode === 'list'
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
            aria-label="List view"
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 mb-6">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search bills by title, number, or subjects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  showFilters ? 'rotate-180' : ''
                }`}
              />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Congressional Bills ({filteredBills.length})
            </span>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              {/* Chamber Filter */}
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Chamber
                </label>
                <select
                  value={chamberFilter}
                  onChange={(e) => setChamberFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="all">All Chambers</option>
                  <option value="Senate">Senate</option>
                  <option value="House">House</option>
                </select>
              </div>

              {/* Policy Area Filter */}
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Policy Area
                </label>
                <select
                  value={policyAreaFilter}
                  onChange={(e) => setPolicyAreaFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="all">All Areas</option>
                  {policyAreas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="Introduced">Introduced</option>
                  <option value="Reported">Reported</option>
                  <option value="PassedHouse">Passed House</option>
                  <option value="PassedSenate">Passed Senate</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'date' | 'number' | 'title')
                  }
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="date">Date (Newest)</option>
                  <option value="number">Bill Number</option>
                  <option value="title">Title</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compare Button */}
      {selectedBills.size === 2 && (
        <div className="fixed bottom-8 right-8 z-50">
          <button
            onClick={handleCompare}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg font-medium shadow-lg transition-all flex items-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            Compare Selected Bills ({selectedBills.size}/2)
          </button>
        </div>
      )}

      {/* Results */}
      {filteredBills.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No bills match your filters.
          </p>
        </div>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBills.map((bill) => (
            <BillCard
              key={bill.id}
              bill={bill}
              isSelected={selectedBills.has(bill.id)}
              onToggle={() => handleToggleSelection(bill.id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          {filteredBills.map((bill) => (
            <BillListItem
              key={bill.id}
              bill={bill}
              isSelected={selectedBills.has(bill.id)}
              onToggle={() => handleToggleSelection(bill.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
