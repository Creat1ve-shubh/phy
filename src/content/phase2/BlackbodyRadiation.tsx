import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
  MostAskedBadge,
} from "@/components/ContentBoxes";

export default function BlackbodyRadiation() {
  return (
    <section id="blackbody-radiation" className="topic-section">
      <h3>2.1 — Blackbody Radiation &amp; Classical Laws</h3>

      <ConceptBox title="What is a Blackbody?" mostAsked>
        <p>
          A <strong>blackbody</strong> is an idealised object that absorbs{" "}
          <strong>all</strong> electromagnetic radiation falling on it — nothing
          is reflected. When heated, it emits radiation whose spectrum depends{" "}
          <strong>only on its temperature</strong>, not on its material or shape.
          Think of a small hole in a furnace wall: any light entering the hole
          bounces around inside and is almost entirely absorbed, making the hole
          act like a perfect blackbody.
        </p>
      </ConceptBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4">
        Classical Radiation Laws
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass rounded-xl p-5">
          <h4 className="font-semibold text-indigo-400 mb-2">
            Stefan-Boltzmann Law
          </h4>
          <p className="text-zinc-400">
            The <strong>total energy radiated</strong> per unit area per unit
            time by a blackbody is proportional to the fourth power of its
            absolute temperature:
          </p>
          <Latex math="E = \sigma T^4" display />
          <p className="text-xs text-zinc-500 mt-1">
            where <Latex math="\sigma = 5.67 \times 10^{-8} \text{ W m}^{-2}\text{K}^{-4}" />{" "}
            (Stefan-Boltzmann constant).
          </p>
        </div>
        <div className="glass rounded-xl p-5">
          <h4 className="font-semibold text-indigo-400 mb-2">
            Wien&apos;s Displacement Law
          </h4>
          <p className="text-zinc-400">
            The wavelength at which a blackbody emits{" "}
            <strong>maximum intensity</strong> shifts to shorter wavelengths as
            temperature rises:
          </p>
          <Latex math="\lambda_{\max} T = b = 2.898 \times 10^{-3} \text{ m·K}" display />
          <p className="text-xs text-zinc-500 mt-1">
            Hotter objects glow blue, cooler ones glow red.
          </p>
        </div>
      </div>

      <ConceptBox title="Rayleigh-Jeans Law & The Ultraviolet Catastrophe">
        <p>
          Lord Rayleigh and James Jeans treated radiation as standing waves in a
          cavity, using classical equipartition of energy. They derived:
        </p>
        <Latex
          math="u(\nu, T) = \frac{8\pi\nu^2}{c^3} k_B T"
          display
        />
        <p className="mt-2">
          This works well at <strong>low frequencies</strong> (long wavelengths), but
          predicts that energy density increases without bound as frequency
          increases — the total radiated energy becomes <strong>infinite</strong>!
          This absurd prediction was called the{" "}
          <strong>&quot;Ultraviolet Catastrophe&quot;</strong> because it fails
          spectacularly in the UV and beyond. Classical physics could not explain
          blackbody radiation.
        </p>
      </ConceptBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4 flex items-center gap-2">
        Planck&apos;s Revolution <MostAskedBadge />
      </h4>

      <ConceptBox title="Planck's Hypothesis" mostAsked>
        <p>
          In 1900, Max Planck made a <strong>revolutionary assumption</strong>:
          the oscillators in the cavity walls cannot have arbitrary energy. Their
          energy is <strong>quantized</strong> in discrete packets:
        </p>
        <Latex math="E_n = nh\nu \quad (n = 0, 1, 2, \ldots)" display />
        <p className="mt-2">
          where <Latex math="h = 6.626 \times 10^{-34}" /> J·s is{" "}
          <strong>Planck&apos;s constant</strong>. This single assumption solved
          the ultraviolet catastrophe and launched quantum physics.
        </p>
      </ConceptBox>

      <DerivationBox title="Planck's Radiation Law" mostAsked>
        <ol>
          <li>
            <p className="mb-1">
              <strong>Average energy of an oscillator:</strong> Instead of the
              classical <Latex math="k_BT" /> per mode, Planck used quantized
              energies <Latex math="E_n = nh\nu" /> with Boltzmann weights:
            </p>
            <Latex
              math="\langle E \rangle = \frac{\sum_{n=0}^{\infty} nh\nu \, e^{-nh\nu/k_BT}}{\sum_{n=0}^{\infty} e^{-nh\nu/k_BT}} = \frac{h\nu}{e^{h\nu/k_BT} - 1}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Density of modes:</strong> The number of standing wave
              modes per unit volume in frequency range <Latex math="d\nu" /> is:
            </p>
            <Latex math="g(\nu)\,d\nu = \frac{8\pi\nu^2}{c^3}\,d\nu" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Planck&apos;s law:</strong> Multiply average energy ×
              density of modes:
            </p>
            <Latex
              math="\boxed{u(\nu, T) = \frac{8\pi h\nu^3}{c^3} \cdot \frac{1}{e^{h\nu/k_BT} - 1}}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Limiting cases:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4 text-zinc-400">
              <li>
                <Latex math="h\nu \ll k_BT" /> (low frequency): <Latex math="e^{h\nu/k_BT} \approx 1 + h\nu/k_BT" />,
                so <Latex math="u \approx \frac{8\pi\nu^2}{c^3}k_BT" /> → <strong>Rayleigh-Jeans</strong>
              </li>
              <li>
                <Latex math="h\nu \gg k_BT" /> (high frequency): exponential dominates → rapid falloff (no catastrophe!)
              </li>
            </ul>
          </li>
        </ol>
      </DerivationBox>

      <MemoryBox>
        <p>
          <strong>Story hook:</strong> Classical physics said &quot;every vibration mode
          gets equal energy&quot; (equipartition). This was like saying every seat
          at a concert costs the same — even the ones behind a pillar. Planck
          said &quot;high-frequency modes cost more energy quanta to excite&quot;,
          so they naturally freeze out. That&apos;s why the UV catastrophe
          disappears.
        </p>
        <p className="mt-2">
          <strong>Pattern recognition:</strong> Planck&apos;s formula has the same
          form as Bose-Einstein distribution × density of states. The key fraction
          is <Latex math="1/(e^{h\nu/k_BT} - 1)" /> — memorise this &quot;Planck factor&quot;.
        </p>
        <p className="mt-2">
          <strong>Mnemonic for laws:</strong> <em>&quot;Stefan&apos;s Fourth,
          Wien&apos;s Inverse&quot;</em> — Stefan says T⁴ for total power,
          Wien says λ_max ∝ 1/T for the peak.
        </p>
      </MemoryBox>

      <FormulaBox
        title="Blackbody Radiation — Master Formulas"
        mostAsked
        formulas={[
          {
            label: "Stefan-Boltzmann",
            math: "E = \\sigma T^4",
          },
          {
            label: "Wien's displacement",
            math: "\\lambda_{\\max} T = b = 2.898 \\times 10^{-3} \\text{ m·K}",
          },
          {
            label: "Rayleigh-Jeans",
            math: "u(\\nu, T) = \\frac{8\\pi\\nu^2}{c^3} k_B T",
          },
          {
            label: "Planck's law",
            math: "u(\\nu, T) = \\frac{8\\pi h\\nu^3}{c^3} \\cdot \\frac{1}{e^{h\\nu/k_BT} - 1}",
          },
          {
            label: "Planck's law (wavelength)",
            math: "u(\\lambda, T) = \\frac{8\\pi hc}{\\lambda^5} \\cdot \\frac{1}{e^{hc/\\lambda k_BT} - 1}",
          },
        ]}
        symbols={[
          { sym: "E", meaning: "Total emitted energy per unit area per unit time", value: "W/m²" },
          { sym: "\\sigma", meaning: "Stefan-Boltzmann constant", value: "5.67×10⁻⁸ W/(m²·K⁴)" },
          { sym: "T", meaning: "Absolute temperature", value: "K" },
          { sym: "\\lambda_{\\max}", meaning: "Wavelength at peak intensity", value: "m" },
          { sym: "b", meaning: "Wien's displacement constant", value: "2.898×10⁻³ m·K" },
          { sym: "u(\\nu, T)", meaning: "Energy density per unit frequency", value: "J/m³·Hz" },
          { sym: "\\nu", meaning: "Frequency", value: "Hz" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
          { sym: "k_B", meaning: "Boltzmann constant", value: "1.38×10⁻²³ J/K" },
          { sym: "h", meaning: "Planck's constant", value: "6.626×10⁻³⁴ J·s" },
          { sym: "\\lambda", meaning: "Wavelength", value: "m" },
          { sym: "u(\\lambda, T)", meaning: "Energy density per unit wavelength", value: "J/m⁴" },
        ]}
      />

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> State and derive Planck&apos;s radiation
            law. Show how it reduces to Rayleigh-Jeans and Wien&apos;s law in
            appropriate limits. (10–12 marks)
          </li>
          <li>
            Explain the ultraviolet catastrophe and how Planck&apos;s hypothesis
            resolved it. (5 marks)
          </li>
          <li>
            Numericals: Use Wien&apos;s law to find λ_max for the Sun (T ≈ 5778 K)
            or use Stefan&apos;s law to find total power emitted.
          </li>
          <li>
            Compare classical vs quantum predictions graphically (energy density
            vs frequency curve).
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
