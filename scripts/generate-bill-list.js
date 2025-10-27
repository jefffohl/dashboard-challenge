import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
  'Wilson',
  'Anderson',
  'Taylor',
  'Moore',
  'Jackson',
];
const states = [
  'CA',
  'NY',
  'TX',
  'FL',
  'IL',
  'PA',
  'OH',
  'GA',
  'NC',
  'MI',
  'NJ',
  'VA',
  'WA',
  'AZ',
  'MA',
  'TN',
  'IN',
  'MO',
  'MD',
  'WI',
];
const policyAreas = [
  'Technology',
  'Healthcare',
  'Education',
  'Environment',
  'Finance',
  'Energy',
  'Transportation',
  'Defense',
  'Agriculture',
  'Commerce',
];
const prefixes = {
  Technology: [
    'Data Privacy',
    'Cybersecurity',
    'AI Regulation',
    'Digital Rights',
  ],
  Healthcare: ['Healthcare Access', 'Prescription Drugs', 'Mental Health'],
  Education: ['Student Loans', 'Higher Education', 'Teacher Support'],
  Environment: ['Climate Action', 'Environmental Protection', 'Clean Energy'],
  Finance: ['Financial Regulation', 'Consumer Protection', 'Banking Reform'],
  Energy: ['Energy Infrastructure', 'Renewable Energy', 'Grid Modernization'],
  Transportation: ['Infrastructure', 'Highway Funding', 'Aviation Safety'],
  Defense: ['Military Support', 'Veterans Affairs', 'National Security'],
  Agriculture: ['Farm Support', 'Food Safety', 'Rural Development'],
  Commerce: ['Trade Reform', 'Small Business', 'Consumer Rights'],
};

const bills = [];

// Keep the 2 real bills
bills.push({
  id: 's.2164-119',
  congress: 119,
  billType: 'S',
  billNumber: 2164,
  chamber: 'Senate',
  titles: {
    official:
      'To direct the Federal Trade Commission to require impact assessments of automated decision systems',
    short: 'Algorithmic Accountability Act of 2025',
  },
  policyArea: 'Technology',
  subjects: ['Technology', 'Privacy', 'Artificial Intelligence'],
  sponsor: { name: 'Sen. Wyden, Ron', party: 'D', state: 'OR' },
  cosponsorsCount: 8,
  committees: [
    {
      name: 'Committee on Commerce, Science, and Transportation',
      code: 'SSCM',
    },
  ],
  introducedDate: '2025-06-25',
  latestAction: {
    date: '2025-09-15',
    chamber: 'Senate',
    text: 'Reported by Committee',
  },
  status: 'Reported',
  links: {
    congressGov:
      'https://www.congress.gov/bill/119th-congress/senate-bill/2164',
  },
});

bills.push({
  id: 's.3312-118',
  congress: 118,
  billType: 'S',
  billNumber: 3312,
  chamber: 'Senate',
  titles: {
    official:
      'To provide a framework for artificial intelligence innovation and accountability',
    short: 'AI Research, Innovation, and Accountability Act of 2023',
  },
  policyArea: 'Technology',
  subjects: ['Technology', 'Artificial Intelligence', 'Research'],
  sponsor: { name: 'Sen. Thune, John', party: 'R', state: 'SD' },
  cosponsorsCount: 7,
  committees: [
    {
      name: 'Committee on Commerce, Science, and Transportation',
      code: 'SSCM',
    },
  ],
  introducedDate: '2023-11-15',
  latestAction: {
    date: '2024-12-18',
    chamber: 'Senate',
    text: 'Reported by Committee',
  },
  status: 'Reported',
  links: {
    congressGov:
      'https://www.congress.gov/bill/118th-congress/senate-bill/3312',
  },
});

// Generate 48 more synthetic bills (just for the list)
for (let i = 0; i < 48; i++) {
  const congress = i % 2 === 0 ? 118 : 119;
  const isSenate = i % 3 === 0;
  const chamber = isSenate ? 'Senate' : 'House';
  const billType = isSenate ? 'S' : 'HR';
  const billNumber = 1000 + i * 17;
  const id = `${billType.toLowerCase()}.${billNumber}-${congress}`;
  const policyArea = policyAreas[i % policyAreas.length];
  const prefix = prefixes[policyArea][i % prefixes[policyArea].length];

  const firstName = firstNames[i % firstNames.length];
  const lastName = lastNames[i % lastNames.length];
  const state = states[i % states.length];

  const year = 2023 + (congress - 118);
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const dateStr = `${year}-${month}-${day}`;

  bills.push({
    id,
    congress,
    billType,
    billNumber,
    chamber,
    titles: {
      official: `To provide ${prefix.toLowerCase()}, and for other purposes.`,
      short: `${prefix} Act of ${congress}`,
    },
    policyArea,
    subjects: [policyArea, `${policyArea} Reform`, 'Federal Legislation'],
    sponsor: {
      name: `${isSenate ? 'Sen.' : 'Rep.'} ${lastName}, ${firstName}`,
      party: i % 2 === 0 ? 'D' : 'R',
      state,
    },
    cosponsorsCount: Math.floor(Math.random() * 25),
    committees: [
      { name: `Committee on ${policyArea}`, code: isSenate ? 'S' : 'H' },
    ],
    introducedDate: dateStr,
    latestAction: { date: dateStr, chamber, text: 'Introduced in ' + chamber },
    status: Math.random() > 0.3 ? 'Introduced' : 'Reported',
    links: {
      congressGov: `https://www.congress.gov/bill/${congress}th-congress/${chamber.toLowerCase()}-bill/${billNumber}`,
    },
  });
}

fs.writeFileSync(
  path.join(__dirname, '..', 'public', 'data', 'index.json'),
  JSON.stringify(bills, null, 2)
);

console.log(`Generated ${bills.length} bills for list view`);
