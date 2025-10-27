import { useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useBillStore } from '../store/billStore';

export default function ComparisonView() {
  const { billId } = useParams<{ billId: string }>();
  const [searchParams] = useSearchParams();
  const { comparison, loading, error, loadComparison } = useBillStore();

  const leftId = searchParams.get('left');
  const rightId = searchParams.get('right');

  useEffect(() => {
    if (billId && leftId && rightId) {
      loadComparison(billId, leftId, rightId);
    }
  }, [billId, leftId, rightId, loadComparison]);

  if (loading) {
    return (
      <div className="text-gray-500 dark:text-gray-400 flex items-center justify-center py-12">
        <div>Loading comparison...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-600 dark:text-red-400 flex items-center justify-center py-12">
        <div>Error: {error}</div>
      </div>
    );
  }

  if (!comparison) {
    return (
      <div className="text-gray-500 dark:text-gray-400 flex items-center justify-center py-12">
        <div>No comparison data found.</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          to={`/bills/${billId}`}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm mb-2 inline-block"
        >
          ← Back to Bill Details
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Bill Comparison
        </h1>
        <div className="flex gap-4 text-sm">
          <div className="bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded border border-blue-200 dark:border-blue-800">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Left Version
            </div>
            <div className="font-medium text-gray-900 dark:text-white">
              {comparison.leftVersionId}
            </div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/30 px-4 py-2 rounded border border-green-200 dark:border-green-800">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Right Version
            </div>
            <div className="font-medium text-gray-900 dark:text-white">
              {comparison.rightVersionId}
            </div>
          </div>
        </div>
      </div>

      {comparison.summary && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Change Summary
          </h3>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {comparison.summary.counts.totalChanges}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Total Changes
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {comparison.summary.counts.add}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Added
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {comparison.summary.counts.remove}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Removed
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {comparison.summary.counts.modify}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Modified
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Changes
        </h3>
        {comparison.changes.map((change) => (
          <div
            key={change.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    change.type === 'add'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                      : change.type === 'remove'
                      ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                      : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                  }`}
                >
                  {change.type}
                </span>
                {change.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {change.aiNote && (
              <div className="mt-4">
                <div className="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500 dark:border-blue-400 p-4">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                    AI Analysis
                  </h4>
                  <p className="text-blue-800 dark:text-blue-200 text-sm">
                    {change.aiNote.summary}
                  </p>
                  {change.aiNote.detail && (
                    <details className="mt-3">
                      <summary className="text-blue-700 dark:text-blue-300 cursor-pointer text-sm font-medium">
                        Show details
                      </summary>
                      <p className="mt-2 text-blue-700 dark:text-blue-300 text-sm">
                        {change.aiNote.detail}
                      </p>
                    </details>
                  )}
                  <div className="mt-3 text-xs text-blue-600 dark:text-blue-400">
                    Confidence: {Math.round(change.aiNote.confidence * 100)}% •{' '}
                    {change.aiNote.grounding}
                  </div>
                </div>
              </div>
            )}

            {change.oldText && (
              <div className="mt-4">
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  Old Text:
                </div>
                <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded p-3 text-sm text-red-900 dark:text-red-200">
                  {change.oldText}
                </div>
              </div>
            )}

            {change.newText && (
              <div className="mt-4">
                <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                  New Text:
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded p-3 text-sm text-green-900 dark:text-green-200">
                  {change.newText}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
