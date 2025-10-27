import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBillStore } from '../store/billStore';
import type { Bill, SectionNode } from '../types/bill';
import type { BillVersion } from '../types/bill';
import type { Action } from '../types/core';

function VersionSection({
  versionLabel,
  versionDate,
}: {
  versionId: string;
  versionLabel: string;
  versionDate: string;
}) {
  return (
    <div className="block p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-900 dark:text-white">
            {versionLabel}
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {versionDate}
          </p>
        </div>
      </div>
    </div>
  );
}

function ActionList({ actions }: { actions: Action[] }) {
  return (
    <div className="space-y-4">
      {actions.map((action, idx) => (
        <div
          key={idx}
          className="border-l-2 border-gray-200 dark:border-gray-700 pl-4"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {action.date}
            </span>
            {action.chamber && (
              <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-300">
                {action.chamber}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {action.text}
          </p>
        </div>
      ))}
    </div>
  );
}

function SectionRenderer({ section }: { section: SectionNode }) {
  const levelStyles = {
    title: 'text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4',
    subtitle: 'text-xl font-semibold text-gray-900 dark:text-white mt-6 mb-3',
    section: 'text-lg font-semibold text-gray-900 dark:text-white mt-4 mb-2',
    subsection: 'text-base font-medium text-gray-900 dark:text-white mt-3 mb-2',
    paragraph: 'text-sm font-medium text-gray-800 dark:text-gray-200 mt-2 mb-1',
  };

  const indentStyles = {
    paragraph: 'ml-4',
    subsection: 'ml-2',
    section: '',
  };

  return (
    <div
      className={`${
        section.level === 'paragraph'
          ? indentStyles.paragraph
          : section.level === 'subsection'
          ? indentStyles.subsection
          : ''
      }`}
    >
      {(section.number || section.heading) && (
        <div className={levelStyles[section.level]}>
          {section.number && <span className="mr-2">{section.number}</span>}
          {section.heading}
        </div>
      )}
      {section.content && (
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
          {section.content}
        </p>
      )}
      {section.children && section.children.length > 0 && (
        <div className="ml-4">
          {section.children.map((child) => (
            <SectionRenderer key={child.id} section={child} />
          ))}
        </div>
      )}
    </div>
  );
}

function BillText({ version }: { version: BillVersion | null }) {
  if (!version || !version.text) {
    return (
      <div className="text-gray-500">No text available for this version.</div>
    );
  }

  return (
    <div className="prose max-w-none">
      {version.text.sections.map((section) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </div>
  );
}

export default function DetailView() {
  const { billId } = useParams<{ billId: string }>();
  const { selectedBill, loadBill, repository } = useBillStore();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'actions' | 'versions'
  >('overview');
  const [selectedVersionId, setSelectedVersionId] = useState<string | null>(
    null
  );
  const [currentVersion, setCurrentVersion] = useState<BillVersion | null>(
    null
  );

  useEffect(() => {
    if (billId) {
      loadBill(billId);
    }
  }, [billId, loadBill]);

  // Auto-load the most recent version when bill loads
  useEffect(() => {
    if (
      selectedBill &&
      selectedBill.versions &&
      selectedBill.versions.length > 0 &&
      !selectedVersionId
    ) {
      const latestVersion =
        selectedBill.versions[selectedBill.versions.length - 1];
      setSelectedVersionId(latestVersion.id);
    }
  }, [selectedBill, selectedVersionId]);

  useEffect(() => {
    if (selectedVersionId && repository) {
      repository.getBillVersion(selectedVersionId).then(setCurrentVersion);
    }
  }, [selectedVersionId, repository]);

  if (!selectedBill) {
    return (
      <div className="text-gray-500 dark:text-gray-400">
        Loading bill details...
      </div>
    );
  }

  const bill = selectedBill as Bill;

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/"
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm mb-2 inline-block"
        >
          ← Back to Bills
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {bill.titles.short}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
          {bill.titles.official}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Sponsor
            </dt>
            <dd className="text-sm text-gray-900 dark:text-white mt-1">
              {bill.sponsor.name}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Introduced
            </dt>
            <dd className="text-sm text-gray-900 dark:text-white mt-1">
              {bill.introducedDate}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Status
            </dt>
            <dd className="text-sm text-gray-900 dark:text-white mt-1">
              {bill.status}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Committees
            </dt>
            <dd className="text-sm text-gray-900 dark:text-white mt-1">
              {bill.committees?.map((c) => c.name).join(', ')}
            </dd>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="flex space-x-8">
          {(['overview', 'actions', 'versions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          {bill.summaries && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Summary
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {bill.summaries[0].text}
              </p>
            </div>
          )}

          {/* Bill Text Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Full Text
              </h3>
              {bill.versions && bill.versions.length > 0 && (
                <select
                  value={selectedVersionId || ''}
                  onChange={(e) => setSelectedVersionId(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {bill.versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.date})
                    </option>
                  ))}
                </select>
              )}
            </div>
            {selectedVersionId && currentVersion && (
              <div className="text-gray-700 dark:text-gray-300">
                <BillText version={currentVersion} />
              </div>
            )}
            {selectedVersionId && !currentVersion && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <p>Loading text...</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'actions' && bill.actions && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Actions
          </h3>
          <ActionList actions={bill.actions} />
        </div>
      )}

      {activeTab === 'versions' && bill.versions && (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Versions
          </h3>

          {/* Compare Versions Section */}
          {bill.versions.length >= 2 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 p-6 mb-6">
              <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4">
                Compare Versions
              </h4>
              <div className="flex gap-4 items-center">
                <select
                  id="left-version"
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  defaultValue={bill.versions[0]?.id}
                >
                  {bill.versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.date})
                    </option>
                  ))}
                </select>
                <span className="text-gray-600 dark:text-gray-400 font-medium">
                  vs
                </span>
                <select
                  id="right-version"
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  defaultValue={bill.versions[1]?.id}
                >
                  {bill.versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.date})
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    const left = document.getElementById(
                      'left-version'
                    ) as HTMLSelectElement;
                    const right = document.getElementById(
                      'right-version'
                    ) as HTMLSelectElement;
                    if (left && right) {
                      window.location.href = `/bills/${bill.id}/compare?left=${left.value}&right=${right.value}`;
                    }
                  }}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                >
                  Compare
                </button>
              </div>
            </div>
          )}

          {/* Version List */}
          <div className="space-y-3">
            {bill.versions.map((version) => (
              <VersionSection
                key={version.id}
                versionId={version.id}
                versionLabel={version.label}
                versionDate={version.date}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
