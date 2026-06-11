import React from "react";
import Latex from "./Latex";
import { Sigma, Lightbulb, PenLine, Target, Brain, Flame } from "lucide-react";
import SymbolTable, { Symbol } from "./SymbolTable";

/* ─── Most Asked Badge ─── */
export function MostAskedBadge({ label = "Most Asked" }: { label?: string }) {
  return (
    <span className="most-asked-badge">
      <Flame size={11} /> {label}
    </span>
  );
}

/* ─── Formula Box ─── */
interface FormulaBoxProps {
  title: string;
  formulas: { label: string; math: string }[];
  note?: string;
  mostAsked?: boolean;
  symbols?: Symbol[];
}

export function FormulaBox({ title, formulas, note, mostAsked, symbols }: FormulaBoxProps) {
  return (
    <div className={`formula-box ${mostAsked ? "hot-topic" : ""}`}>
      <div className="formula-label flex items-center gap-1.5">
        <Sigma size={14} /> {title}
        {mostAsked && <MostAskedBadge />}
      </div>
      <div className="space-y-2.5">
        {formulas.map((f, i) => (
          <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-zinc-400 shrink-0" style={{ fontSize: "0.938rem" }}>{f.label}:</span>
            <Latex math={f.math} display />
          </div>
        ))}
      </div>
      {note && <p className="text-zinc-500 text-xs mt-3 italic">{note}</p>}
      {symbols && symbols.length > 0 && <SymbolTable symbols={symbols} />}
    </div>
  );
}


/* ─── Key Concept Box ─── */
interface ConceptBoxProps {
  title: string;
  children: React.ReactNode;
  mostAsked?: boolean;
}

export function ConceptBox({ title, children, mostAsked }: ConceptBoxProps) {
  return (
    <div className={`concept-box ${mostAsked ? "hot-topic" : ""}`}>
      <div className="concept-label flex items-center gap-1.5">
        <Lightbulb size={14} /> {title}
        {mostAsked && <MostAskedBadge />}
      </div>
      <div className="text-zinc-300 leading-relaxed">{children}</div>
    </div>
  );
}

/* ─── Derivation Box ─── */
interface DerivationBoxProps {
  title: string;
  children: React.ReactNode;
  mostAsked?: boolean;
}

export function DerivationBox({ title, children, mostAsked }: DerivationBoxProps) {
  return (
    <div className={`derivation-box ${mostAsked ? "hot-topic" : ""}`}>
      <div className="derivation-label flex items-center gap-1.5">
        <PenLine size={14} /> {title}
        {mostAsked && <MostAskedBadge label="Most Asked Derivation" />}
      </div>
      <div className="derivation-steps text-zinc-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
}

/* ─── Exam Focus Box ─── */
interface ExamBoxProps {
  children: React.ReactNode;
}

export function ExamBox({ children }: ExamBoxProps) {
  return (
    <div className="exam-box">
      <div className="exam-label flex items-center gap-1.5">
        <Target size={14} /> Exam Focus
      </div>
      <div className="text-zinc-300 leading-relaxed">{children}</div>
    </div>
  );
}

/* ─── Memory Tip Box ─── */
interface MemoryBoxProps {
  title?: string;
  children: React.ReactNode;
}

export function MemoryBox({ title = "How to Memorise", children }: MemoryBoxProps) {
  return (
    <div className="memory-box">
      <div className="memory-label flex items-center gap-1.5">
        <Brain size={14} /> {title}
      </div>
      <div className="text-zinc-300 leading-relaxed">{children}</div>
    </div>
  );
}
