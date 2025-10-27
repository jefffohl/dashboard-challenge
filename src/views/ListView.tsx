import { useEffect } from 'react';
import { useBillStore } from '../store/billStore';
import { Link } from 'react-router-dom';
import type { BillListItem } from '../types/bill';

function BillCard({ bill }: { bill: BillListItem }) {
  return (
    <Link
      to={`/bills/${bill.id}`}
      className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 p-6"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {bill.billType} {bill.billNumber}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {bill.titles.official}
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            {bill.subjects?.slice(0, 3).map((subject) => (
              <span
                key={subject}
                className="px-2 py-1 bg-blue-50 text-blue-700 rounded"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>
        <div className="ml-4 text-right">
          <div className="text-sm text-gray-500">{bill.chamber}</div>
          <div className="text-xs text-gray-400 mt-1">
            {bill.introducedDate}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ListView() {
  const { bills, loading, error, loadBills } = useBillStore();

  useEffect(() => {
    loadBills();
  }, [loadBills]);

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

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Congressional Bills
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bills.map((bill) => (
          <BillCard key={bill.id} bill={bill} />
        ))}
      </div>
    </div>
  );
}
