# Bill Comparison Dashboard

A React-based web application for comparing congressional bill versions with AI-powered annotations to help legislative staffers understand changes between bill revisions.

## Features

- **List View**: Browse all available bills with metadata (sponsor, date, status, subjects)
- **Detail View**: View full bill information including actions timeline and version history
- **Comparison View**: Side-by-side comparison of two bill versions with:
  - Granular change detection (add/remove/modify)
  - AI-powered annotations explaining the significance of changes
  - Categorized changes by type (Funding, Authority, EffectiveDate, etc.)
  - Confidence scores and grounding information

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components

## Architecture

### Frontend-Only Design

This app is designed as a frontend-only application with canned JSON data stored in `public/data/`. There is no backend server:

- All bill data is stored as static JSON files
- AI annotations are pre-generated mock data
- Perfect for demos, testing, and development

### Data Structure

```
public/data/
├── index.json                    # List of all bills (BillListItem[])
├── bills/
│   └── {billId}/
│       └── bill.json            # Full bill data (Bill)
├── versions/
│   └── {versionId}.json         # Bill version full text (BillVersion)
└── comparisons/
    └── {billId}/
        └── {leftId}__{rightId}.json  # Comparison result (ComparisonResult)
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/          # React components (Layout, UI elements)
├── views/              # Page components (ListView, DetailView, ComparisonView)
├── store/              # Zustand state management
├── types/              # TypeScript type definitions
│   ├── enums.ts       # Enumerated types
│   ├── core.ts        # Core interfaces (MemberRef, Action, etc.)
│   ├── bill.ts        # Bill-related types
│   ├── compare.ts     # Comparison types
│   └── repo.ts        # Repository interface
└── lib/                # Utility functions
```

## Data Model

### Bill Types

- **BillListItem**: Summary card data (for list view)
- **Bill**: Full bill with actions, versions, summaries
- **BillVersion**: Full text of a specific version with structured sections
- **ComparisonResult**: Diff result with AI annotations

### AI Annotations

Each change includes:

- **Summary**: Concise description of the change
- **Detail**: Extended explanation (optional)
- **Citations**: Pinpoint references to bill sections
- **Confidence**: 0-1 score indicating certainty
- **Grounding**: Source of the annotation
- **Tags**: Change categories (Funding, Authority, etc.)

## Demo Data

The app includes sample data for:

- **S. 2164** (119th Congress) - Algorithmic Accountability Act of 2025
- **S. 3312** (118th Congress) - AI Research, Innovation, and Accountability Act

Each bill includes:

- Introduced version (original)
- Reported version (with mock amendments for demo)

## Future Enhancements

- Real XML bill parsing from Congress.gov
- Integration with actual LLM APIs for dynamic annotations
- Side-by-side text diff view with syntax highlighting
- Export comparisons to PDF/Word
- Advanced filtering and search
- User authentication and saved comparisons

## License

MIT
