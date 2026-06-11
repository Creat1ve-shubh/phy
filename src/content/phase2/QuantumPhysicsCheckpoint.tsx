import React from "react";
import Latex from "@/components/Latex";
import { CheckCircle } from "lucide-react";

export default function QuantumPhysicsCheckpoint() {
  const questions = [
    {
      q: "Why does the Rayleigh-Jeans law fail at high frequencies? What assumption did Planck make to fix it?",
      hint: "Rayleigh-Jeans uses classical equipartition (kBT per mode), which makes energy density diverge as ν². Planck quantized oscillator energies (E = nhν), so high-frequency modes are exponentially suppressed because they cost too much energy to excite.",
    },
    {
      q: "In the photoelectric effect, why doesn't increasing the intensity of light below the threshold frequency eject electrons?",
      hint: "Each photon interacts with one electron. If hν < φ (work function), no single photon has enough energy to free an electron. More photons (higher intensity) just means more below-threshold attempts — none succeed. Energy isn't accumulated from multiple photons classically.",
    },
    {
      q: "In Compton scattering, what is the maximum possible wavelength shift? At what angle does it occur?",
      hint: "Maximum shift occurs at φ = 180° (backscatter): Δλ_max = 2h/(mₑc) = 2 × 0.02426 Å = 0.04852 Å. This is independent of the incident wavelength.",
    },
    {
      q: "An electron is accelerated through 150 V. Calculate its de Broglie wavelength. Why can electrons be diffracted by crystals but baseballs cannot?",
      hint: "λ = 1.226/√150 ≈ 0.1 nm = 1 Å. This is comparable to crystal lattice spacings (~few Å), so diffraction is observable. A baseball at 40 m/s has λ ~ 10⁻³⁴ m — far smaller than any physical aperture.",
    },
    {
      q: "A particle is confined to a region of size Δx = 0.1 nm. Estimate the minimum kinetic energy of the particle if it is (a) an electron and (b) a proton.",
      hint: "Δp ≥ ℏ/(2Δx). KE ≈ (Δp)²/(2m). For electron: KE ≈ ℏ²/(8m_e(Δx)²) ≈ 0.95 eV. For proton: KE ≈ 0.5 meV (1836× smaller because of larger mass). Heavier particles are more 'classical'.",
    },
  ];

  return (
    <section id="quantum-physics-checkpoint" className="topic-section">
      <div className="checkpoint-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <CheckCircle size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white m-0 border-none p-0">
              Phase 2 — Study Checkpoint
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Test your understanding before moving to Quantum Mechanics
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
                <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-zinc-200 font-medium">
                  {item.q}
                </span>
              </summary>
              <div className="px-5 pb-4 pt-1 ml-9 border-t border-zinc-800">
                <p className="text-emerald-400/90 leading-relaxed">
                  💡 <strong>Hint/Answer:</strong> {item.hint}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
          <p className="text-zinc-300">
            <strong className="text-emerald-400">🎯 Phase 2 Complete!</strong>{" "}
            If you can explain the Compton derivation from memory and solve
            uncertainty principle numericals, you&apos;re ready for Quantum
            Mechanics (Phase 3).
          </p>
        </div>
      </div>
    </section>
  );
}
