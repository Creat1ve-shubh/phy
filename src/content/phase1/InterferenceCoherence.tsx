import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function InterferenceCoherence() {
  return (
    <section id="interference-coherence" className="topic-section">
      <h3>1.1 — Interference & Coherence</h3>

      <ConceptBox title="What is Interference?">
        <p>
          When two or more light waves overlap at a point in space, their electric
          fields <strong>add together</strong> (superposition principle). If the
          crests align — you get bright spots (<em>constructive interference</em>
          ). If a crest meets a trough — you get darkness (
          <em>destructive interference</em>). Think of it as two speakers playing
          the same note: at some spots the sound is louder (constructive), at
          others it nearly cancels out (destructive).
        </p>
      </ConceptBox>

      <p className="text-zinc-300 text-sm mt-4">
        For sustained, visible interference patterns, two conditions must be met:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
        <div className="glass rounded-xl p-4">
          <h4 className="text-sm font-semibold text-indigo-400 mb-2">
            Temporal Coherence
          </h4>
          <p className="text-xs text-zinc-400">
            The light source must maintain a constant phase relationship{" "}
            <strong>over time</strong>. Measured by the{" "}
            <em>coherence time</em>{" "}
            <Latex math="\tau_c" /> and{" "}
            <em>coherence length</em>{" "}
            <Latex math="L_c = c\,\tau_c" />. Lasers have long coherence lengths
            (~km); incandescent bulbs have very short ones (~µm).
          </p>
        </div>
        <div className="glass rounded-xl p-4">
          <h4 className="text-sm font-semibold text-indigo-400 mb-2">
            Spatial Coherence
          </h4>
          <p className="text-xs text-zinc-400">
            The wave fronts must be correlated <strong>across space</strong> —
            meaning different points on the wavefront maintain a fixed phase
            relation. A point source has perfect spatial coherence; an extended
            source (like a light bulb) does not.
          </p>
        </div>
      </div>

      <FormulaBox
        title="Coherence Relations"
        formulas={[
          {
            label: "Coherence length",
            math: "L_c = c\\,\\tau_c = \\frac{c}{\\Delta\\nu} \\approx \\frac{\\lambda^2}{\\Delta\\lambda}",
          },
          {
            label: "Superposition",
            math: "E = E_1 + E_2 = E_0\\sin(\\omega t) + E_0\\sin(\\omega t + \\phi)",
          },
          {
            label: "Resultant intensity",
            math: "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi",
          },
        ]}
        note="Δν is the bandwidth of the source; Δλ is the spectral width."
        symbols={[
          { sym: "L_c", meaning: "Coherence length", value: "m" },
          { sym: "\\tau_c", meaning: "Coherence time", value: "s" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
          { sym: "\\Delta\\nu", meaning: "Frequency bandwidth", value: "Hz" },
          { sym: "\\Delta\\lambda", meaning: "Spectral width", value: "m" },
          { sym: "E", meaning: "Electric field" },
          { sym: "\\omega", meaning: "Angular frequency", value: "rad/s" },
          { sym: "\\phi", meaning: "Phase difference", value: "rad" },
          { sym: "I", meaning: "Intensity", value: "W/m²" },
        ]}
      />

      <ConceptBox title="Conditions for Sustained Interference">
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Sources must be <strong>coherent</strong> (constant phase difference).</li>
          <li>Sources must have the <strong>same frequency</strong> (monochromatic).</li>
          <li>Amplitudes should be comparable for high contrast fringes.</li>
          <li>
            <strong>Constructive:</strong> path difference{" "}
            <Latex math="\Delta = n\lambda" /> (n = 0, 1, 2…)
          </li>
          <li>
            <strong>Destructive:</strong> path difference{" "}
            <Latex math="\Delta = (n + \tfrac{1}{2})\lambda" />
          </li>
        </ul>
      </ConceptBox>

      <MemoryBox title="How to Remember">
        <p>
          <strong>Mnemonic — &quot;CFC&quot;:</strong> <em>C</em>oherent, <em>F</em>requency
          same, <em>C</em>omparable amplitudes. For constructive → &quot;whole
          wavelengths add up&quot; (nλ). For destructive → &quot;half-step off&quot;
          (n+½)λ.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>Define temporal vs spatial coherence — 2-mark question staple.</li>
          <li>
            Derive resultant intensity{" "}
            <Latex math="I = 4I_0 \cos^2(\phi/2)" /> for equal-amplitude sources.
          </li>
          <li>
            Numerical on coherence length from given Δλ or Δν.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
