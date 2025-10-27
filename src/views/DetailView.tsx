import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBillStore } from '../store/billStore';
import type { Bill } from '../types/bill';
import type { Action } from '../types/core';

function VersionSection({
  versionId,
  billId,
}: {
  versionId: string;
  billId: string;
}) {
  return (
    <Link
      to={`/bills/${billId}/compare?left=${versionId}&right=${versionId}`}
      className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
    >
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-900">
            {versionId.split('-').pop()}
          </h4>
          <p className="text-sm text-gray-500">{versionId}</p>
        </div>
        <div className="text-blue-600 text-sm font-medium">View →</div>
      </div>
    </Link>
  );
}

function ActionList({ actions }: { actions: Action[] }) {
  return (
    <div className="space-y-4">
      {actions.map((action, idx) => (
        <div key={idx} className="border-l-2 border-gray-200 pl-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-gray-900">
              {action.date}
            </span>
            {action.chamber && (
              <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">
                {action.chamber}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600">{action.text}</p>
        </div>
      ))}
    </div>
  );
}

export default function DetailView() {
  const { billId } = useParams<{ billId: string }>();
  const { selectedBill, loadBill } = useBillStore();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'actions' | 'versions'
  >('overview');

  useEffect(() => {
    if (billId) {
      loadBill(billId);
    }
  }, [billId, loadBill]);

  if (!selectedBill) {
    return <div className="text-gray-500">Loading bill details...</div>;
  }

  const bill = selectedBill as Bill;

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800 text-sm mb-2 inline-block"
        >
          ← Back to Bills
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          {bill.titles.short}
        </h1>
        <p className="text-lg text-gray-600 mt-2">{bill.titles.official}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm font-medium text-gray-500">Sponsor</dt>
            <dd className="text-sm text-gray-900 mt-1">{bill.sponsor.name}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Introduced</dt>
            <dd className="text-sm text-gray-900 mt-1">
              {bill.introducedDate}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Status</dt>
            <dd className="text-sm text-gray-900 mt-1">{bill.status}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Committees</dt>
            <dd className="text-sm text-gray-900 mt-1">
              {bill.committees?.map((c) => c.name).join(', ')}
            </dd>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {(['overview', 'actions', 'versions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'overview' && bill.summaries && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
          <p className="text-gray-600">{bill.summaries[0].text}</p>
        </div>
      )}

      {activeTab === 'actions' && bill.actions && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
          <ActionList actions={bill.actions} />
        </div>
      )}

      {activeTab === 'versions' && bill.versions && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Versions</h3>
          {bill.versions.map((version) => (
            <VersionSection
              key={version.id}
              versionId={version.id}
              billId={bill.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
