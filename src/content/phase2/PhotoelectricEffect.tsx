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

export default function PhotoelectricEffect() {
  return (
    <section id="photoelectric-effect" className="topic-section">
      <h3>
        2.2 — Photoelectric Effect{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="The Experiment">
        <p>
          When light shines on a metal surface, electrons are ejected if the
          light&apos;s frequency exceeds a threshold. The key observations that{" "}
          <strong>classical wave theory cannot explain</strong>:
        </p>
        <ul className="list-disc list-inside space-y-1.5 mt-2">
          <li>
            Electrons are emitted <strong>instantaneously</strong> — no time
            delay, even at very low intensities.
          </li>
          <li>
            Increasing intensity increases the <strong>number</strong> of
            electrons but not their maximum kinetic energy.
          </li>
          <li>
            Below a threshold frequency <Latex math="\nu_0" />, no electrons
            are emitted regardless of intensity.
          </li>
          <li>
            Maximum KE depends <strong>linearly</strong> on frequency.
          </li>
        </ul>
      </ConceptBox>

      <ConceptBox title="Classical Failure vs Quantum Success">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <div className="rounded-lg bg-red-500/5 border border-red-500/15 p-4">
            <h5 className="font-semibold text-red-400 mb-2">❌ Classical Prediction</h5>
            <ul className="list-disc list-inside space-y-1 text-zinc-400">
              <li>Energy proportional to intensity → any frequency should work</li>
              <li>Time delay expected for dim light</li>
              <li>No threshold frequency</li>
            </ul>
          </div>
          <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/15 p-4">
            <h5 className="font-semibold text-emerald-400 mb-2">✅ Quantum Explanation</h5>
            <ul className="list-disc list-inside space-y-1 text-zinc-400">
              <li>Light comes as photons with energy <Latex math="E = h\nu" /></li>
              <li>One photon → one electron interaction (instantaneous)</li>
              <li>Threshold: <Latex math="h\nu_0 = \phi" /> (work function)</li>
            </ul>
          </div>
        </div>
      </ConceptBox>

      <DerivationBox title="Einstein's Photoelectric Equation" mostAsked>
        <ol>
          <li>
            <p className="mb-1">
              <strong>Photon energy:</strong> Each photon carries energy{" "}
              <Latex math="E = h\nu" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Work function:</strong> Minimum energy to free an electron
              from the metal surface is <Latex math="\phi = h\nu_0" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Energy conservation:</strong> The photon&apos;s energy goes
              into overcoming the work function + giving the electron kinetic
              energy:
            </p>
            <Latex
              math="\boxed{h\nu = \phi + K_{\max} = h\nu_0 + \tfrac{1}{2}mv_{\max}^2}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Stopping potential:</strong> The maximum KE can be measured
              by applying a reverse voltage <Latex math="V_0" />:
            </p>
            <Latex math="eV_0 = K_{\max} = h\nu - \phi" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Graph interpretation:</strong> Plot of <Latex math="V_0" /> vs{" "}
              <Latex math="\nu" /> gives a straight line with slope{" "}
              <Latex math="h/e" /> and x-intercept at <Latex math="\nu_0" />.
            </p>
          </li>
        </ol>
      </DerivationBox>

      <MemoryBox>
        <p>
          <strong>Story hook:</strong> Imagine a photon as a bullet and the
          electron as a ball stuck in a pit (work function). One bullet per ball.
          Doesn&apos;t matter how many weak pebbles you throw (low-frequency
          photons) — if a single pebble can&apos;t lift the ball out, nothing
          happens. But one powerful bullet (high-frequency photon) kicks it out
          instantly.
        </p>
        <p className="mt-2">
          <strong>Mnemonic:</strong> <em>&quot;hν = φ + KE&quot;</em> → &quot;photon
          energy = escape cost + leftover kinetic energy.&quot; The formula is
          just energy conservation in one line.
        </p>
        <p className="mt-2">
          <strong>Pattern:</strong> Slope of <Latex math="V_0" /> vs <Latex math="\nu" />{" "}
          is <Latex math="h/e" /> — this is how Millikan measured Planck&apos;s
          constant. The y-intercept is <Latex math="-\phi/e" />.
        </p>
      </MemoryBox>

      <FormulaBox
        title="Photoelectric Effect"
        mostAsked
        formulas={[
          { label: "Einstein's equation", math: "h\\nu = \\phi + \\frac{1}{2}mv_{\\max}^2" },
          { label: "Stopping potential", math: "eV_0 = h\\nu - \\phi" },
          { label: "Threshold frequency", math: "\\nu_0 = \\frac{\\phi}{h}" },
          { label: "Threshold wavelength", math: "\\lambda_0 = \\frac{hc}{\\phi}" },
        ]}
        symbols={[
          { sym: "h", meaning: "Planck's constant", value: "6.626×10⁻³⁴ J·s" },
          { sym: "\\nu", meaning: "Frequency of incident light", value: "Hz" },
          { sym: "\\phi", meaning: "Work function of the material", value: "J or eV" },
          { sym: "m", meaning: "Mass of electron", value: "9.11×10⁻³¹ kg" },
          { sym: "v_{\\max}", meaning: "Maximum velocity of emitted electron", value: "m/s" },
          { sym: "e", meaning: "Elementary charge", value: "1.602×10⁻¹⁹ C" },
          { sym: "V_0", meaning: "Stopping potential", value: "V" },
          { sym: "\\nu_0", meaning: "Threshold frequency", value: "Hz" },
          { sym: "\\lambda_0", meaning: "Threshold wavelength", value: "m" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
        ]}
      />

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> Explain the photoelectric effect.
            What are the experimental observations that classical theory fails
            to explain? How does Einstein&apos;s photon theory explain each? (8–10 marks)
          </li>
          <li>
            Derive Einstein&apos;s photoelectric equation and explain the
            significance of threshold frequency and stopping potential. (5 marks)
          </li>
          <li>
            Numerical: &quot;Light of wavelength 400 nm strikes a metal with work
            function 2.0 eV. Find the stopping potential and max KE.&quot;
          </li>
          <li>
            Draw and explain the <Latex math="V_0" /> vs <Latex math="\nu" /> graph. What
            does the slope represent?
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
