# FolioDesk  (  [https://foliodesk.ai.studio/](https://foliodesk-sigma.vercel.app/) )

**Precision PDF Editor, Imposition, OCR & AI Study Workbench**

FolioDesk is a full-stack web application built for students and working professionals to edit, reorganize, unlock, crop, color-invert, impose, compress, OCR, and study PDF documents—all with live cross-tab synchronization and compact PDF exports.

---

## Features

- **Page Organization & Merging**
  - Reorder slides up/down or via drag-and-drop.
  - Merge multiple PDFs into a single workspace.
  - Insert blank, ruled-line, or graph-grid note pages, duplicate pages, rotate pages, and delete single pages or ranges (e.g., `2, 4-5`).
- **Password-Protected PDFs**
  - Open and edit encrypted PDFs by entering the document password.
  - Permanently remove password protection in one click while keeping text selectable.
- **Visual & Precision Cropping**
  - Drag interactive crop handles directly on the live PDF preview or use presets (`Trim Margins`, `Header / Footer`, `Left Half`, `Right Half`) and per-edge sliders.
  - Apply live across all pages, the current page, or selected pages.
- **Dark-to-White Color Inversion**
  - Convert black-background lecture slides into crisp printable white pages using **Standard Invert**, **Smart Light Mode** (hue-preserving), or **Ink-Saver Print** (grayscale).
- **N-Up Sheet Layout & Handout Imposition**
  - Arrange 2, 3, 4, 5, 6, 8, 9, or custom grids horizontally or vertically across the entire PDF.
  - Configure A4/Letter paper, orientation, margins, spacing, slide borders, student note lines, sheet page numbers, and diagonal watermarks.
- **High-Accuracy OCR**
  - Extract structured Markdown or plain text from scanned/image-only PDFs via Vision OCR (`/api/ocr`), or extract fast embedded text locally for digital PDFs.
  - Edit extracted text inline and optionally embed it as a searchable text layer on export.
- **AI Document Studio**
  - Powered by `/api/ai`: **Ask PDF** Q&A chat, structured **Summarize**, interactive **Flashcards**, multiple-choice **Practice Quiz**, and **Action Items** extraction.
- **Compact & Optimized PDF Export**
  - Preserves pure lossless vectors for uninverted pages—including cropped and rotated pages inside N-up layouts.
  - Uses placement-aware resolution scaling, JPEG DCTDecode compression for rasterized/inverted/unlocked pages, embedded asset deduplication, and PDF object stream compression.
  - Choose between **Smallest File**, **Balanced**, and **High Quality** presets, plus optional heavy scan/image shrinking.
- **Unified Cross-Tab Sync & Responsive Layout**
  - All edits across **Organize**, **Crop**, **Layout**, **Invert**, **OCR**, and **AI Studio** stay synced live in a single workspace store with unified Undo/Redo.
  - **Desktop & Horizontal Tablet**: 2/3 live edited PDF preview on the left + 1/3 editing controls on the right.
  - **Mobile & Vertical Tablet**: Dedicated switchable **Live PDF** and **Edit Options** views.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **PDF Engine**: `pdf-lib` (vector manipulation, imposition, export) & `pdfjs-dist` (client-side rendering & decryption)
- **Backend**: Node.js + Express (`server.ts`)
- **AI & Vision OCR**: `@google/genai` (server-side proxy routes `/api/ocr` and `/api/ai`)

---

## Getting Started

### Prerequisites

- Node.js 22+
- npm

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and add your Gemini API key (required for Vision OCR and AI Studio; all core PDF editing, cropping, inversion, N-up layout, password unlock, and export features run locally in the browser):

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY="your-gemini-api-key"
```

### 3. Run in Development

```bash
npm run dev
```

The app runs on `http://localhost:3000`.

### 4. Production Build & Start

```bash
npm run build
NODE_ENV=production npm start
```

---

## Scripts & Testing

| Command | Description |
| --- | --- |
| `npm run dev` | Start Express + Vite development server on port 3000 |
| `npm run build` | Build production frontend bundle to `dist/` |
| `npm start` | Run Express server (`node server.ts`) |
| `npm run lint` | Run TypeScript type check (`tsc --noEmit`) |

Run unit tests (page operations, N-up layout math, color inversion, crop transforms, PDF encryption, compression, viewport layout, and workspace reducer):

```bash
npx tsx --test src/utils/*.test.ts src/store/*.test.ts
```

---

## Project Structure

```text
├── server.ts                  # Express backend (/api/health, /api/ocr, /api/ai) + Vite middleware
├── index.html                 # HTML entry point & metadata
├── src/
│   ├── App.tsx                # Workspace shell, responsive split/paged layout & modals
│   ├── types/pdf.ts           # Shared workspace, page, layout, OCR, AI & export types
│   ├── store/
│   │   ├── workspaceReducer.ts # Centralized cross-tab state & unified Undo/Redo
│   │   └── WorkspaceContext.tsx
│   ├── components/
│   │   ├── LivePdfPane.tsx    # Live edited PDF preview (Document, Grid, List, Sheets, Crop, Invert, OCR)
│   │   ├── EditingOptionsPane.tsx # 6 synced editing tabs (Organize, Crop, Layout, Invert, OCR, AI Studio)
│   │   ├── AiAssistantView.tsx # Chat, Summarize, Flashcards, Quiz & Action Items
│   │   ├── ExportModal.tsx    # Compression presets, size comparison & PDF export
│   │   ├── PasswordModal.tsx  # Password prompt for encrypted PDFs
│   │   └── TopBar.tsx         # Navigation, Undo/Redo, mobile page switcher & Export
│   └── utils/
│       ├── pdfEngine.ts       # PDF loading, rendering, unlocking & optimized export
│       ├── pdfCompression.ts  # Compression presets, N-up scaling & vector placement math
│       ├── layoutMath.ts      # N-up grid imposition & note-line calculations
│       ├── cropMath.ts        # Visual & native PDF crop box transforms
│       ├── colorTransform.ts  # Standard, Smart Light & Ink-Saver pixel transforms
│       ├── pageOperations.ts  # Reorder, rotate, duplicate, range parse & blank pages
│       └── samplePdfs.ts      # Locally generated sample PDFs (slides, notes, scan, encrypted)
└── public/
    └── favicon.ico
```
