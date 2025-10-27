import { Link, useParams } from 'react-router-dom';

export default function BillComparisonView() {
  const { billId1, billId2 } = useParams<{
    billId1: string;
    billId2: string;
  }>();

  return (
    <div className="max-w-[1800px] mx-auto">
      <div className="mb-6">
        <Link
          to="/"
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm mb-2 inline-block"
        >
          ← Back to Bills
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Bill Comparison
        </h1>
      </div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Left Column - Bill 1 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-blue-50 dark:bg-blue-900/20">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Bill 1
            </div>
            <div className="font-bold text-lg text-gray-900 dark:text-white">
              {billId1}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
              <div>
                <h3 className="font-semibold mb-2">
                  To direct the Federal Trade Commission...
                </h3>
                <p className="mb-3">
                  Be it enacted by the Senate and House of Representatives of
                  the United States of America in Congress assembled,
                </p>
                <h4 className="font-semibold mb-2">SECTION 1. SHORT TITLE.</h4>
                <p className="mb-2">
                  This Act may be cited as the "Algorithmic Accountability Act
                  of 2025".
                </p>
                <h4 className="font-semibold mb-2">SECTION 2. DEFINITIONS.</h4>
                <p className="mb-2">In this Act:</p>
                <ul className="list-disc ml-6 mb-2">
                  <li>
                    (1) AUTOMATED DECISION SYSTEM.— The term "automated decision
                    system" means any system, software, or process that uses
                    computation to make or support decisions, recommendations,
                    or judgments.
                  </li>
                  <li>
                    (2) HIGH-RISK AUTOMATED DECISION SYSTEM.— The term
                    "high-risk automated decision system" means an automated
                    decision system that poses a significant risk to the privacy
                    or security of personal information of consumers.
                  </li>
                </ul>
                <h4 className="font-semibold mb-2">
                  SECTION 3. IMPACT ASSESSMENTS.
                </h4>
                <p className="mb-2">
                  Not later than 2 years after the date of enactment of this
                  Act, the Commission shall promulgate rules requiring entities
                  to conduct impact assessments for high-risk automated decision
                  systems.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column - AI Analysis */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-purple-50 dark:bg-purple-900/20">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              AI Analysis
            </div>
            <div className="font-bold text-lg text-gray-900 dark:text-white">
              Key Differences
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4 text-sm">
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-400 p-3 rounded-r">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                  Regulatory Focus
                </h4>
                <p className="text-blue-800 dark:text-blue-200">
                  Bill 1 focuses on Federal Trade Commission oversight, while
                  Bill 2 emphasizes Department of Commerce authority. This
                  reflects different jurisdictional approaches to technology
                  regulation.
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 dark:border-green-400 p-3 rounded-r">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">
                  Scope of Application
                </h4>
                <p className="text-green-800 dark:text-green-200">
                  Bill 1 applies to entities with annual revenue exceeding $50
                  million, whereas Bill 2 has a lower threshold of $25 million.
                  This broader scope in Bill 2 could affect more small
                  businesses.
                </p>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-500 dark:border-orange-400 p-3 rounded-r">
                <h4 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">
                  Enforcement Mechanism
                </h4>
                <p className="text-orange-800 dark:text-orange-200">
                  The most significant difference is in enforcement: Bill 1
                  relies on FTC enforcement actions, while Bill 2 creates a new
                  independent regulatory body with adjudicative powers.
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 dark:border-purple-400 p-3 rounded-r">
                <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">
                  Consumer Rights
                </h4>
                <p className="text-purple-800 dark:text-purple-200">
                  Bill 2 includes explicit consumer rights provisions including
                  the right to appeal algorithmic decisions, which is absent
                  from Bill 1. This represents a more comprehensive consumer
                  protection approach.
                </p>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 dark:border-red-400 p-3 rounded-r">
                <h4 className="font-semibold text-red-900 dark:text-red-300 mb-2">
                  Timeline and Implementation
                </h4>
                <p className="text-red-800 dark:text-red-200">
                  Bill 1 requires implementation within 24 months, while Bill 2
                  allows 36 months for compliance. The longer timeline in Bill 2
                  suggests recognition of the complexity of regulatory
                  requirements.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Bill 2 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-green-50 dark:bg-green-900/20">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              Bill 2
            </div>
            <div className="font-bold text-lg text-gray-900 dark:text-white">
              {billId2}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
              <div>
                <h3 className="font-semibold mb-2">
                  To regulate automated decision systems and ensure algorithmic
                  fairness...
                </h3>
                <p className="mb-3">
                  Be it enacted by the Senate and House of Representatives of
                  the United States of America in Congress assembled,
                </p>
                <h4 className="font-semibold mb-2">SECTION 1. SHORT TITLE.</h4>
                <p className="mb-2">
                  This Act may be cited as the "Algorithmic Fairness and
                  Accountability Act of 2025".
                </p>
                <h4 className="font-semibold mb-2">SECTION 2. DEFINITIONS.</h4>
                <p className="mb-2">In this Act:</p>
                <ul className="list-disc ml-6 mb-2">
                  <li>
                    (1) AUTOMATED SYSTEM.— The term "automated system" means any
                    computational process that makes decisions affecting
                    individuals without meaningful human review.
                  </li>
                  <li>
                    (2) CRITICAL AUTOMATED SYSTEM.— The term "critical automated
                    system" means any automated system that impacts privacy,
                    security, or civil rights in a manner that could cause
                    substantial harm.
                  </li>
                </ul>
                <h4 className="font-semibold mb-2">
                  SECTION 3. REGULATORY FRAMEWORK.
                </h4>
                <p className="mb-2">
                  The Secretary of Commerce, in consultation with stakeholders,
                  shall establish regulations governing critical automated
                  systems within 36 months of enactment.
                </p>
                <h4 className="font-semibold mb-2">
                  SECTION 4. CONSUMER RIGHTS.
                </h4>
                <p className="mb-2">
                  Consumers shall have the right to be informed of automated
                  decision-making, to contest adverse decisions, and to receive
                  human review of algorithmic determinations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
