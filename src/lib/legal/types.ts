export type LegalBlock =
  | { type: "clause" | "para"; text: string; items?: string[]; itemStyle?: "alpha" | "bullet" }
  | {
      type: "table";
      head: string[];
      rows: { purpose: string; detail: string; basis: string; info: string[] }[];
    };

export type LegalSection = { heading: string; blocks: LegalBlock[] };
