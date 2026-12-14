# Project Context: כלי עזר בקרת איכות

## Core Tech Stack
- React 18+ with Vite
- Tailwind CSS for all styling
- Lucide-React for icons
- No Database (Static JSON only)

## AI Behavior & Coding Rules
1. **RTL First:** Always write components with Right-To-Left (Hebrew) layout in mind. Use `dir="rtl"` standard practices and logical Tailwind classes (e.g., `ml-`, `mr-`, `pl-`, `pr-` should be handled carefully, prefer `ms-`, `me-`, `ps-`, `pe-` if configured, or stick to RTL logic).
2. **Mobile-First:** Default all Tailwind classes to mobile views first, then scale up using `md:` or `lg:` prefixes only if necessary.
3. **Source Citations:** Never generate a standard rule, table, or calculation without explicitly rendering the source (e.g., `source.name`) in the UI. 
4. **Code Completeness:** Provide fully functional, complete React components. Do not leave `// TODO` or `...` placeholders unless explicitly asked.
5. **No Backend:** Do not suggest Next.js API routes, Express servers, or database connections. All data must be fetched from local `src/data/standards.json`.
6. **Language:** Write code, variables, and components in English. Write user-facing UI text strictly in Hebrew.