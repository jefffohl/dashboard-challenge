import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to extract text from XML elements
function extractText(xml, startTag, endTag) {
  const start = xml.indexOf(startTag);
  if (start === -1) return null;
  const startContent = start + startTag.length;
  const end = xml.indexOf(endTag, startContent);
  if (end === -1) return null;
  return xml.substring(startContent, end).trim();
}

// Helper to extract all occurrences
function extractAll(xml, tag) {
  const results = [];
  const openTag = `<${tag}`;
  const closeTag = `</${tag}>`;
  let pos = 0;
  while (true) {
    const start = xml.indexOf(openTag, pos);
    if (start === -1) break;
    const end = xml.indexOf(closeTag, start);
    if (end === -1) break;
    results.push(xml.substring(start, end + closeTag.length));
    pos = end + closeTag.length;
  }
  return results;
}

function parseBillFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');

  // Extract basic metadata
  const billNumber = extractText(content, '<legis-num>', '</legis-num>');
  const congress = extractText(content, '<congress>', '</congress>');
  const title = extractText(content, '<official-title>', '</official-title>');
  const shortTitle =
    extractText(content, '<short-title>', '</short-title>') ||
    extractText(content, '<current-chamber>', '</current-chamber>');

  // Extract sponsor
  let sponsor = '';
  const sponsorMatch = content.match(
    /<sponsor[^>]*name="([^"]*)"[^>]*>(.*?)<\/sponsor>/
  );
  if (sponsorMatch) {
    sponsor = sponsorMatch[2] || sponsorMatch[1];
  }

  // Extract action date
  const actionDateMatch = content.match(
    /<action-date[^>]*date="([^"]*)"[^>]*>(.*?)<\/action-date>/
  );
  const dateStr = actionDateMatch ? actionDateMatch[2] : '';
  const date =
    actionDateMatch && actionDateMatch[1]
      ? `${actionDateMatch[1].substring(0, 4)}-${actionDateMatch[1].substring(
          4,
          6
        )}-${actionDateMatch[1].substring(6, 8)}`
      : '';

  // Extract sections
  const sections = [];
  const sectionElements = extractAll(content, 'section');

  sectionElements.forEach((sectionXml, idx) => {
    const id = extractText(sectionXml, 'id="', '"') || `section-${idx}`;
    const enum_ = extractText(sectionXml, '<enum>', '</enum>');
    const header = extractText(sectionXml, '<header>', '</header>');
    const textContent =
      extractText(sectionXml, '<text', '</text>')
        ?.replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim() || '';

    if (enum_ || header) {
      sections.push({
        id,
        level: 'section',
        number: enum_ || '',
        heading: header || '',
        content: textContent,
        children: [],
      });
    }
  });

  return {
    metadata: {
      billNumber: billNumber?.replace(/S\.?\s*/i, '') || '0',
      congress: congress?.match(/\d+/)?.[0] || '0',
      title,
      shortTitle,
      sponsor,
      date,
    },
    sections,
  };
}

// Main execution
function main() {
  const dataDir = path.join(__dirname, '..', 'data', 'legislation');
  const outputDir = path.join(__dirname, '..', 'public', 'data');

  // Ensure output directories exist
  fs.mkdirSync(path.join(outputDir, 'bills'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'versions'), { recursive: true });

  const files = fs.readdirSync(dataDir);
  const bills = [];

  for (const billFolder of files) {
    const billPath = path.join(dataDir, billFolder);
    if (!fs.statSync(billPath).isDirectory()) continue;

    const xmlFile = fs.readdirSync(billPath).find((f) => f.endsWith('.xml'));
    if (!xmlFile) continue;

    const parsed = parseBillFile(path.join(billPath, xmlFile));

    // Create bill ID
    const billId = `s.${parsed.metadata.billNumber}-${parsed.metadata.congress}`;
    const versionId = `${billId}-Introduced`;

    // Create bill list item
    const billListItem = {
      id: billId,
      congress: parseInt(parsed.metadata.congress),
      billType: 'S',
      billNumber: parseInt(parsed.metadata.billNumber),
      chamber: 'Senate',
      titles: {
        official: parsed.metadata.title,
        short: parsed.metadata.shortTitle,
      },
      policyArea: 'Technology',
      subjects: ['Technology', 'Privacy', 'Artificial Intelligence'],
      sponsor: {
        name: `Sen. ${parsed.metadata.sponsor}`,
      },
      cosponsorsCount: 5,
      committees: [
        {
          name: 'Committee on Commerce, Science, and Transportation',
          code: 'SSCM',
        },
      ],
      introducedDate: parsed.metadata.date,
      latestAction: {
        date: parsed.metadata.date,
        chamber: 'Senate',
        text: 'Introduced',
      },
      status: 'Introduced',
      links: {
        congressGov: `https://www.congress.gov/bill/${parsed.metadata.congress}th-congress/senate-bill/${parsed.metadata.billNumber}`,
      },
    };

    bills.push(billListItem);

    // Create full bill with version
    const bill = {
      ...billListItem,
      actions: [billListItem.latestAction],
      versions: [
        {
          id: versionId,
          label: 'Introduced',
          date: parsed.metadata.date,
          chamber: 'Senate',
        },
      ],
    };

    // Create version
    const version = {
      id: versionId,
      billId,
      label: 'Introduced',
      date: parsed.metadata.date,
      chamber: 'Senate',
      text: {
        sections,
      },
    };

    // Write files
    fs.writeFileSync(
      path.join(outputDir, 'bills', billId, 'bill.json'),
      JSON.stringify(bill, null, 2)
    );

    fs.writeFileSync(
      path.join(outputDir, 'versions', `${versionId}.json`),
      JSON.stringify(version, null, 2)
    );
  }

  // Write index
  fs.writeFileSync(
    path.join(outputDir, 'index.json'),
    JSON.stringify(bills, null, 2)
  );

  console.log(`Processed ${bills.length} bills`);
}

main();
