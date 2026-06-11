import React from "react";
import { CheckCircle } from "lucide-react";

export default function QMCheckpoint() {
  const questions = [
    {
      q: "For a particle in an infinite potential well of width L, what is the probability of finding the particle in the middle third (L/3 to 2L/3) for (a) the ground state (n=1) and (b) the first excited state (n=2)?",
      hint: "Integrate |ψₙ|² from L/3 to 2L/3. For n=1: P ≈ 0.195 + (1/2π)sin(2π/3) ≈ 0.82. For n=2: the second state has a node at L/2, so the probability in the middle third is lower, ≈ 0.20. The particle 'avoids' the centre in the n=2 state.",
    },
    {
      q: "How does the finite potential well differ from the infinite well in terms of: (a) number of bound states, (b) energy levels, and (c) wave function behaviour at boundaries?",
      hint: "(a) Finite: limited number of bound states; infinite: unlimited. (b) Finite well energies are slightly lower (effective box is larger due to penetration). (c) Finite: ψ decays exponentially outside; infinite: ψ = 0 outside. The finite well always has at least one bound state.",
    },
    {
      q: "An electron encounters a potential barrier of height 5 eV and width 2 nm. Its energy is 3 eV. Calculate κ and estimate the tunneling probability.",
      hint: "κ = √(2m(V₀-E))/ℏ = √(2 × 9.1×10⁻³¹ × 2 × 1.6×10⁻¹⁹) / (1.055×10⁻³⁴) ≈ 7.24 × 10⁹ m⁻¹. T ≈ e^(-2κL) = e^(-2 × 7.24×10⁹ × 2×10⁻⁹) = e^(-28.96) ≈ 2.6 × 10⁻¹³. Extremely unlikely!",
    },
    {
      q: "Explain in your own words why a particle in a box cannot have zero energy. Use the uncertainty principle.",
      hint: "If E = 0, then p = 0 (exactly known). But the particle is confined to length L, so Δx ≤ L. By HUP: Δp ≥ ℏ/(2L) > 0. This contradicts p = 0 exactly. Therefore E cannot be zero. The minimum energy E₁ = h²/(8mL²) is the 'zero-point energy'.",
    },
    {
      q: "What is a qubit? If a qubit is in state |ψ⟩ = (1/√3)|0⟩ + √(2/3)|1⟩, what is the probability of measuring |0⟩ and |1⟩?",
      hint: "A qubit is a quantum bit that can exist in a superposition of |0⟩ and |1⟩. P(|0⟩) = |1/√3|² = 1/3 ≈ 33.3%. P(|1⟩) = |√(2/3)|² = 2/3 ≈ 66.7%. Note: probabilities sum to 1.",
    },
  ];

  return (
    <section id="qm-checkpoint" className="topic-section">
      <div className="checkpoint-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
            <CheckCircle size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white m-0 border-none p-0">
              Phase 3 — Study Checkpoint
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Test your understanding before moving to Atomic Physics
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((item, i) => (
            <details
              key={i}
              className="group glass rounded-xl overflow-hidden"
            >
              <summary className="cursor-pointer px-5 py-4 flex items-start gap-3 hover:bg-zinc-800/30 transition-colors list-none">
                <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-zinc-200 font-medium">
                  {item.q}
                </span>
              </summary>
              <div className="px-5 pb-4 pt-1 ml-9 border-t border-zinc-800">
                <p className="text-yellow-400/90 leading-relaxed">
                  💡 <strong>Hint/Answer:</strong> {item.hint}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
          <p className="text-zinc-300">
            <strong className="text-yellow-400">🎯 Phase 3 Complete!</strong>{" "}
            If you can derive energy levels for a particle in a box from scratch
            and explain tunneling intuitively, you&apos;re ready for Phase 4:
            Atomic Physics &amp; Superconductivity.
          </p>
        </div>
      </div>
    </section>
  );
}
