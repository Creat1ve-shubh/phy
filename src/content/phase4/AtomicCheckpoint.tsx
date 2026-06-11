import React from "react";
import { CheckCircle, Trophy } from "lucide-react";

export default function AtomicCheckpoint() {
  const questions = [
    {
      q: "An X-ray tube operates at 50 kV. Calculate the minimum wavelength of X-rays produced. What spectrum component does this cutoff belong to?",
      hint: "λ_min = hc/(eV) = (6.626×10⁻³⁴ × 3×10⁸) / (1.6×10⁻¹⁹ × 50000) = 0.0248 nm = 0.248 Å. This is the Duane-Hunt limit and belongs to the continuous (Bremsstrahlung) spectrum, not the characteristic lines.",
    },
    {
      q: "Why can population inversion not be achieved in a two-level laser system? How does a three-level system solve this problem?",
      hint: "In a 2-level system, stimulated emission and absorption have equal rates (B₁₂ = B₂₁). Maximum achievable is N₂ = N₁ (saturation), never N₂ > N₁. In a 3-level system, atoms are pumped to level 3, then rapidly decay to a metastable level 2 (long lifetime). Lasing occurs between level 2 and level 1. The fast 3→2 decay populates level 2, while 2→1 spontaneous decay is slow, so N₂ builds up beyond N₁.",
    },
    {
      q: "Explain why the Meissner effect cannot be explained by zero resistance alone. What additional physics is needed?",
      hint: "A perfect conductor (ρ=0) would freeze magnetic flux inside when cooled — field lines can't change because dB/dt would induce infinite currents. But a superconductor EXPELS existing flux (Meissner effect), regardless of whether the field was applied before or after cooling. This proves superconductivity is a thermodynamic phase with B=0 as an equilibrium property, not just ρ=0. London equations (or the order parameter in GL theory) provide the additional physics.",
    },
    {
      q: "The Kα X-ray wavelength for element A (Z=26, Fe) is 1.94 Å. Predict the Kα wavelength for element B (Z=29, Cu) using Moseley's law.",
      hint: "From Moseley's law: √ν ∝ (Z-1). So ν_Cu/ν_Fe = [(29-1)/(26-1)]² = (28/25)² = 1.2544. Since λ = c/ν: λ_Cu = λ_Fe / 1.2544 = 1.94/1.2544 ≈ 1.55 Å. (Actual value: 1.54 Å — excellent agreement!)",
    },
    {
      q: "In BCS theory, what are Cooper pairs? Why does the energy gap lead to zero resistance?",
      hint: "Cooper pairs are bound states of two electrons with opposite momenta and spins, coupled via lattice vibrations (phonons). Below Tc, all Cooper pairs condense into the same quantum state. The energy gap 2Δ means scattering requires breaking a pair (costing 2Δ). When kBT ≪ 2Δ, thermal energy can't break pairs → no scattering → zero resistance.",
    },
  ];

  return (
    <section id="atomic-checkpoint" className="topic-section">
      <div className="checkpoint-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
            <CheckCircle size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white m-0 border-none p-0">
              Phase 4 — Study Checkpoint
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Final phase — test your exam readiness!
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
                <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-zinc-200 font-medium">
                  {item.q}
                </span>
              </summary>
              <div className="px-5 pb-4 pt-1 ml-9 border-t border-zinc-800">
                <p className="text-red-400/90 leading-relaxed">
                  💡 <strong>Hint/Answer:</strong> {item.hint}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-emerald-500/10 border border-indigo-500/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-500 flex items-center justify-center">
              <Trophy size={20} className="text-white" />
            </div>
            <h4 className="text-lg font-bold text-white">
              🎓 All 4 Phases Complete!
            </h4>
          </div>
          <p className="text-zinc-300">
            You&apos;ve covered the entire syllabus — Optics, Quantum Physics,
            Quantum Mechanics, and Atomic Physics with Superconductivity.
            Review your weak areas, practice the &quot;Most Asked&quot;
            derivations until you can write them from memory, and solve
            numerical problems with confidence. You&apos;ve got this! 🚀
          </p>
        </div>
      </div>
    </section>
  );
}
