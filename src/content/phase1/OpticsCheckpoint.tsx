import React from "react";
import Latex from "@/components/Latex";
import { CheckCircle } from "lucide-react";

export default function OpticsCheckpoint() {
  const questions = [
    {
      q: "Two coherent sources produce an interference pattern. If the intensity from each source is I₀, what is the maximum and minimum intensity in the pattern? What if the amplitudes are E₀ and 2E₀?",
      hint: "Use I_max = (√I₁ + √I₂)² and I_min = (√I₁ − √I₂)². For unequal amplitudes, the minimum is NOT zero.",
    },
    {
      q: "In Young's experiment, if the slit separation is halved and the screen distance is doubled, by what factor does the fringe width change?",
      hint: "β = λD/d → new β = λ(2D)/(d/2) = 4λD/d = 4β. The fringe width quadruples.",
    },
    {
      q: "Why is the centre of Newton's rings DARK in reflected light but BRIGHT in transmitted light?",
      hint: "At the contact point, t → 0 so the path difference is just λ/2 (from the phase change at the denser medium). This means destructive interference in reflection, constructive in transmission.",
    },
    {
      q: "A single slit of width 0.1 mm is illuminated by light of wavelength 600 nm. Calculate the angular position of the first minimum and the angular half-width of the central maximum.",
      hint: "First minimum: sin θ = λ/a = 6×10⁻⁷ / 10⁻⁴ = 6×10⁻³ rad. Half-width of central max = same = 6×10⁻³ rad ≈ 0.34°.",
    },
    {
      q: "Unpolarized light of intensity I₀ passes through three polarizers. The first is vertical, the second is at 45° to vertical, and the third is horizontal. What is the final intensity?",
      hint: "After P1: I₀/2 (polarized vertical). After P2: (I₀/2)cos²45° = I₀/4. After P3: (I₀/4)cos²45° = I₀/8. Without the middle polarizer, intensity would be ZERO!",
    },
  ];

  return (
    <section id="optics-checkpoint" className="topic-section">
      <div className="checkpoint-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center">
            <CheckCircle size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white m-0 border-none p-0">
              Phase 1 — Study Checkpoint
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Test your understanding before moving to Quantum Physics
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
                <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-sm text-zinc-200 font-medium">
                  {item.q}
                </span>
              </summary>
              <div className="px-5 pb-4 pt-1 ml-9 border-t border-zinc-800">
                <p className="text-sm text-emerald-400/90 leading-relaxed">
                  💡 <strong>Hint/Answer:</strong> {item.hint}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-emerald-500/10 border border-indigo-500/20">
          <p className="text-sm text-zinc-300">
            <strong className="text-indigo-400">🎯 Phase 1 Complete!</strong>{" "}
            If you answered 4+ questions correctly, you have a solid foundation
            in Optics. Review any weak areas before proceeding to Phase 2:
            Quantum Physics.
          </p>
        </div>
      </div>
    </section>
  );
}
