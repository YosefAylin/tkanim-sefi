Project Plan: כלי עזר בקרת איכות
A Mobile-First Web Application for Construction Professionals in Israel to easily access, search, and calculate building standards on the field.

1. Tech Stack
Framework: React (via Vite)

Styling: Tailwind CSS (for rapid, responsive UI)

Icons: Lucide-React

Hosting: Vercel (Static export)

Database: NO DB for V1. All data is stored locally in JSON to ensure lightning-fast performance and offline capability.

2. Core Features (MVP)
Standards Catalog: Categorized list of Israeli building standards (e.g., IS 1205 plumbing, IS 1523 walls, IS 1920 plaster).

Smart Calculators: Input-based tools returning standard requirements (e.g., Input: Pipe diameter 110mm -> Output: Minimum slope 2.0%).

Advanced Search: Fuzzy Search (e.g., Fuse.js) to find clauses even with minor typos.

Image/Diagram Zoom: Schematics open in a full-screen modal with pinch-to-zoom capabilities.

Quick Share (WhatsApp): A button to share a specific standard/clause via WhatsApp.

Mandatory Source Citations (CRITICAL): Every standard, text, or calculation displayed MUST explicitly state its exact source (standard number, specific clause, document name) and provide a button/link to view the original source image.

3. UI/UX Guidelines
RTL First: The entire application MUST be Right-To-Left (Hebrew). Use dir="rtl" on the body and configure Tailwind for RTL logic.

Mobile-First Design:

Bottom Navigation Bar (Search, Catalog, Calculators).

Fat-Finger Design: Large tap targets (min 44x44px) for field workers using gloves.

High Contrast: UI must be readable under direct sunlight (dark text on light background, clear distinct buttons).

4. Architecture & Directory Tree
Source images and static files must be placed in Vite's public folder for direct routing. The AI should expect and build upon the following structure:

/tkanim-sefi
├── public/
│   └── standards_sources/
│       ├── plumbing/
│       │   ├── standard_1205_part2_2.3.png
│       │   └── standard_1205_part4_2.4.2.png
│       ├── walls/
│       │   ├── standard_1523_table1.png
│       │   └── standard_table_spans.png
│       └── plaster/
│           └── standard_steel_mesh.png
├── src/
│   ├── data/
│   │   └── standards.json
│   ├── components/
│   │   ├── Calculator.jsx
│   │   ├── ImageZoomModal.jsx
│   │   └── BottomNav.jsx
│   ├── App.jsx
│   └── index.css

5. Data Structure Example (src/data/standards.json)
Every entry must include a source object pointing to the exact file reference.

{
"standards": [
{
"id": "1205_2_2.3",
"title": "שיפועים ותמיכות בצנרת אופקית",
"category": "plumbing",
"tags": ["שיפועים", "תמיכות", "צנרת", "ביוב", "נקזים"],
"source": {
"name": "תקן 1205 חלק 2 סעיף 2.3",
"imagePath": "/standards_sources/plumbing/standard_1205_part2_2.3.png"
},
"content": "לצנרת נקזים אופקית יהיו שיפועים כמפורט...",
"hasCalculator": true
}
]
}

6. Development Steps for the AI Assistant
Initialize Tailwind CSS, setup RTL in index.css, and create the main layout with a Bottom Navigation Bar.

Create src/data/standards.json based on the structure above.

Build the "Standards List" and "Standard Detail" components. Ensure every view clearly displays the source.name credit.

Implement the Image Zoom modal fetching images from the /standards_sources/ paths.

Build the "Smart Calculator" component for standard validations.

Implement Fuzzy Search functionality.

Add the WhatsApp sharing functionality.