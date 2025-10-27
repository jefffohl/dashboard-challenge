import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Sample data pools
const firstNames = [
  'John',
  'Jane',
  'Robert',
  'Mary',
  'Michael',
  'Patricia',
  'James',
  'Jennifer',
  'David',
  'Elizabeth',
  'William',
  'Susan',
  'Richard',
  'Nancy',
  'Joseph',
  'Lisa',
  'Thomas',
  'Karen',
  'Charles',
  'Betty',
];
const lastNames = [
  'Smith',
  'Johnson',
  'Williams',
  'Brown',
  'Jones',
  'Garcia',
  'Miller',
  'Davis',
  'Rodriguez',
  'Martinez',
  'Hernandez',
  'Lopez',
  'Gonzalez',
  'Wilson',
  'Anderson',
  'Thomas',
  'Taylor',
  'Moore',
  'Jackson',
  'Martin',
];
const states = [
  'AL',
  'AK',
  'AZ',
  'AR',
  'CA',
  'CO',
  'CT',
  'DE',
  'FL',
  'GA',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY',
];

const policyAreas = [
  'Technology',
  'Healthcare',
  'Education',
  'Environment',
  'Energy',
  'Transportation',
  'Finance',
  'Defense',
  'Agriculture',
  'Immigration',
  'Social Welfare',
  'Taxation',
  'Commerce',
  'Labor',
  'Housing',
];
const subjects = {
  Technology: [
    'Technology',
    'Privacy',
    'Artificial Intelligence',
    'Cybersecurity',
  ],
  Healthcare: ['Healthcare', 'Medicaid', 'Medicare', 'Prescription Drugs'],
  Education: ['Education', 'Higher Education', 'Student Loans', 'K-12'],
  Environment: [
    'Climate Change',
    'Environmental Protection',
    'Renewable Energy',
  ],
  Energy: [
    'Energy Policy',
    'Oil and Gas',
    'Nuclear Energy',
    'Alternative Energy',
  ],
  Transportation: ['Infrastructure', 'Highways', 'Aviation', 'Railroads'],
  Finance: ['Financial Regulation', 'Banking', 'Consumer Protection'],
  Defense: ['National Security', 'Military', 'Veterans Affairs'],
  Agriculture: ['Agriculture', 'Food Safety', 'Rural Development'],
  Immigration: ['Immigration', 'Border Security', 'Citizenship'],
  'Social Welfare': ['Social Security', 'Medicaid', 'Food Assistance'],
  Taxation: ['Taxation', 'Tax Policy', 'IRS'],
  Commerce: ['Trade', 'International Commerce', 'Competition'],
  Labor: ['Employment', 'Labor Rights', 'Workplace Safety'],
  Housing: ['Housing', 'Affordable Housing', 'Homelessness'],
};

const actionTexts = [
  'Introduced in Senate',
  'Introduced in House',
  'Referred to Committee',
  'Reported by Committee',
  'Committee consideration and mark-up session held',
  'Hearings held by Committee',
  'Committee report filed',
  'Ordered to be Reported',
  'Placed on Senate Legislative Calendar',
];

const statuses = ['Introduced', 'Reported', 'PassedHouse', 'PassedSenate'];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(startYear = 2023, endYear = 2025) {
  const start = new Date(startYear, 0, 1);
  const end = new Date(endYear, 11, 31);
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
}

function randomBillNumber() {
  return Math.floor(Math.random() * 9000) + 1000;
}

function generateBill(congress, billType, chamber) {
  const billNumber = randomBillNumber();
  const id = `${billType.toLowerCase()}.${billNumber}-${congress}`;
  const firstName = random(firstNames);
  const lastName = random(lastNames);
  const state = random(states);
  const policyArea = random(policyAreas);
  const billSubjects = subjects[policyArea] || ['General'];

  const introducedDate = randomDate(2023, 2025);
  const reportedDate =
    introducedDate.getTime() + 60 * 60 * 24 * 30 * Math.random() * 6;

  const titleSuffixes = {
    Technology: [
      'Data Privacy and Protection',
      'Cybersecurity Enhancement',
      'Artificial Intelligence Regulation',
      'Online Privacy Rights',
      'Digital Competition',
    ],
    Healthcare: [
      'Healthcare Access Expansion',
      'Prescription Drug Affordability',
      'Medicare Modernization',
      'Mental Health Services',
      'Rural Healthcare Improvement',
    ],
    Education: [
      'Student Loan Relief',
      'Higher Education Affordability',
      'K-12 Education Enhancement',
      'Teacher Training Programs',
      'Vocational Education Support',
    ],
    Environment: [
      'Climate Resilience',
      'Environmental Justice',
      'Carbon Reduction',
      'Clean Energy Transition',
      'Conservation Funding',
    ],
    Energy: [
      'Energy Independence',
      'Renewable Energy Incentives',
      'Grid Modernization',
      'Nuclear Safety',
      'Energy Efficiency Standards',
    ],
  };

  const suffixPool = titleSuffixes[policyArea] || [
    'Reform',
    'Enhancement',
    'Modernization',
    'Protection',
    'Support',
  ];
  const title = `To ${random(
    suffixPool
  ).toLowerCase()}, and for other purposes.`;
  const shortTitle = `${policyArea} ${random(suffixPool)} Act of ${congress}`;

  const versions = [];
  if (Math.random() > 0.3) {
    versions.push({
      id: `${id}-Introduced`,
      label: 'Introduced',
      date: introducedDate.toISOString().split('T')[0],
      chamber: chamber,
    });

    if (Math.random() > 0.5) {
      versions.push({
        id: `${id}-Reported`,
        label: 'Reported',
        date: new Date(reportedDate).toISOString().split('T')[0],
        chamber: chamber,
      });
    }
  }

  const billListItem = {
    id,
    congress: Number(congress),
    billType,
    billNumber,
    chamber: chamber,
    titles: {
      official: title,
      short: shortTitle,
    },
    policyArea,
    subjects: billSubjects.slice(0, 3),
    sponsor: {
      name: `${
        chamber === 'Senate' ? 'Sen.' : 'Rep.'
      } ${lastName}, ${firstName}`,
      party: Math.random() > 0.5 ? 'D' : 'R',
      state: state,
    },
    cosponsorsCount: Math.floor(Math.random() * 20),
    committees: [
      {
        name: `Committee on ${policyArea}`,
        code: chamber === 'Senate' ? 'S' : 'H',
      },
    ],
    introducedDate: introducedDate.toISOString().split('T')[0],
    latestAction: {
      date: introducedDate.toISOString().split('T')[0],
      chamber: chamber,
      text: random(actionTexts),
    },
    status: versions.length > 1 ? 'Reported' : 'Introduced',
    links: {
      congressGov: `https://www.congress.gov/bill/${congress}th-congress/${chamber.toLowerCase()}-bill/${billNumber}`,
    },
  };

  return { billListItem, versions, id };
}

function generateAllBills() {
  const dataDir = path.join(__dirname, '..', 'public', 'data');

  // Create directories
  fs.mkdirSync(path.join(dataDir, 'bills'), { recursive: true });
  fs.mkdirSync(path.join(dataDir, 'versions'), { recursive: true });
  fs.mkdirSync(path.join(dataDir, 'comparisons'), { recursive: true });

  const bills = [];
  const congresses = [118, 119];
  const billTypes = {
    Senate: ['S', 'SRES', 'SJRES'],
    House: ['HR', 'HRES', 'HJRES'],
  };

  // Generate 80 bills
  for (let i = 0; i < 80; i++) {
    const congress = random(congresses);
    const chamber = random(['Senate', 'House']);
    const billType = random(billTypes[chamber]);

    const { billListItem, versions, id } = generateBill(
      congress,
      billType,
      chamber
    );
    bills.push(billListItem);

    // Create full bill JSON
    const bill = {
      ...billListItem,
      summaries: [
        {
          date: billListItem.introducedDate,
          text: `This bill ${random([
            'addresses',
            'establishes',
            'provides for',
            'enacts',
          ])} ${random(
            billListItem.subjects
          ).toLowerCase()} and related matters.`,
        },
      ],
      actions: [
        billListItem.latestAction,
        {
          date: billListItem.introducedDate,
          chamber,
          text: `Referred to ${billListItem.committees[0].name}`,
        },
      ],
      versions,
    };

    fs.writeFileSync(
      path.join(dataDir, 'bills', id, 'bill.json'),
      JSON.stringify(bill, null, 2)
    );
  }

  // Write index
  fs.writeFileSync(
    path.join(dataDir, 'index.json'),
    JSON.stringify(bills, null, 2)
  );

  console.log(`Generated ${bills.length} bills`);
}

generateAllBills();
