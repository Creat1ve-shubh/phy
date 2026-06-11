import React from "react";
import Latex from "./Latex";

export interface Symbol {
  sym: string;       // LaTeX string for the symbol
  meaning: string;   // plain-text explanation
  value?: string;    // optional numeric value / unit
}

interface SymbolTableProps {
  symbols: Symbol[];
}

export default function SymbolTable({ symbols }: SymbolTableProps) {
  if (!symbols || symbols.length === 0) return null;
  return (
    <div className="symbol-table">
      <p className="symbol-table-label">Symbol Guide</p>
      <div className="symbol-grid">
        {symbols.map((s, i) => (
          <div key={i} className="symbol-row">
            <span className="symbol-sym">
              <Latex math={s.sym} />
            </span>
            <span className="symbol-eq">=</span>
            <span className="symbol-meaning">
              {s.meaning}
              {s.value && (
                <span className="symbol-value"> ({s.value})</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
