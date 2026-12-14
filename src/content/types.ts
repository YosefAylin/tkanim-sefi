export type Category =
  | 'concrete_blocks'
  | 'plumbing'
  | 'plaster'
  | 'tiles_and_adhesives'
  | 'sealing'
  | 'primers';

export const categoryLabels: Record<Category, string> = {
  concrete_blocks: 'בלוקי בטון',
  plumbing: 'אינסטלציה',
  plaster: 'טיח',
  tiles_and_adhesives: 'אריחים ודבקים',
  sealing: 'איטום',
  primers: 'פריימרים',
};

export type SourceKind = 'image' | 'pdf';

export type DocumentType = 'standard' | 'manufacturer';

export interface SourceFile {
  src: string;
  caption: string;
  kind: SourceKind;
}

export interface StandardTable {
  id: string;
  title: string;
  columns: string[];
  rows: string[][];
  notes?: string[];
}

export interface StandardSection {
  title?: string;
  items: string[];
}

export interface Standard {
  id: string;
  code: string;
  title: string;
  category: Category;
  docType?: DocumentType;
  summary: string;
  source: SourceFile;
  sections: StandardSection[];
  tables?: StandardTable[];
  calculatorIds?: string[];
  notes?: string[];
}
