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

export default function LaserPhysics() {
  return (
    <section id="laser-physics" className="topic-section">
      <h3>
        4.2 — Laser Physics{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="What is LASER?" mostAsked>
        <p>
          <strong>LASER</strong> = Light Amplification by Stimulated Emission of
          Radiation. A laser produces light that is:
        </p>
        <ul className="list-disc list-inside space-y-1.5 mt-2">
          <li>
            <strong>Monochromatic:</strong> Extremely narrow bandwidth (single
            colour/frequency).
          </li>
          <li>
            <strong>Coherent:</strong> All photons are in phase (high temporal
            and spatial coherence).
          </li>
          <li>
            <strong>Collimated:</strong> Nearly parallel beam with very low
            divergence.
          </li>
          <li>
            <strong>High intensity:</strong> Energy concentrated in a narrow
            beam.
          </li>
        </ul>
      </ConceptBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4">
        Spontaneous vs Stimulated Emission
      </h4>

      <ConceptBox title="Three Fundamental Processes">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-red-400 mb-1.5">Absorption</h5>
            <p className="text-zinc-400 text-sm">
              An atom in ground state absorbs a photon of energy{" "}
              <Latex math="h\nu = E_2 - E_1" /> and jumps to the excited state.
              Rate ∝ <Latex math="N_1 \cdot u(\nu)" />.
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Spontaneous Emission</h5>
            <p className="text-zinc-400 text-sm">
              An excited atom <strong>randomly</strong> drops to a lower state
              and emits a photon. The emitted photons are in{" "}
              <strong>random directions</strong> and phases. Rate ∝{" "}
              <Latex math="N_2" /> (Einstein A coefficient).
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-emerald-400 mb-1.5">Stimulated Emission</h5>
            <p className="text-zinc-400 text-sm">
              An incoming photon <strong>triggers</strong> an excited atom to
              emit an <strong>identical photon</strong> — same frequency,
              phase, direction, and polarization. This is the key to laser
              action. Rate ∝ <Latex math="N_2 \cdot u(\nu)" />.
            </p>
          </div>
        </div>
      </ConceptBox>

      <ConceptBox title="Einstein's A & B Coefficients" mostAsked>
        <p>
          Einstein showed that in thermal equilibrium, the rates of absorption
          and emission must balance:
        </p>
        <Latex
          math="N_1 B_{12} u(\nu) = N_2 A_{21} + N_2 B_{21} u(\nu)"
          display
        />
        <p className="mt-2">
          Solving for <Latex math="u(\nu)" /> and comparing with Planck&apos;s law:
        </p>
        <Latex math="B_{12} = B_{21} \quad \text{and} \quad \frac{A_{21}}{B_{21}} = \frac{8\pi h\nu^3}{c^3}" display />
        <p className="mt-2 text-zinc-400">
          This shows that <Latex math="B_{12} = B_{21}" /> (absorption and
          stimulated emission are equally probable) and the ratio A/B increases
          rapidly with frequency (spontaneous emission dominates at high
          frequencies).
        </p>
      </ConceptBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4 flex items-center gap-2">
        Population Inversion &amp; Laser Action <MostAskedBadge />
      </h4>

      <ConceptBox title="Why Population Inversion is Essential" mostAsked>
        <p>
          Normally, <Latex math="N_1 > N_2" /> (more atoms in lower state —
          Boltzmann distribution). Net effect: <strong>absorption
          dominates</strong>. For laser action, we need{" "}
          <Latex math="N_2 > N_1" /> (<strong>population inversion</strong>)
          so that stimulated emission dominates over absorption.
        </p>
        <p className="mt-2">
          Population inversion <strong>cannot</strong> be achieved with just 2
          energy levels (equilibrium always favours N₁ &gt; N₂). We need{" "}
          <strong>3-level</strong> or <strong>4-level</strong> systems:
        </p>
        <ul className="list-disc list-inside space-y-1.5 mt-2">
          <li>
            <strong>Metastable state:</strong> An excited state with a{" "}
            <strong>long lifetime</strong> (slow spontaneous decay). Atoms
            accumulate here, creating population inversion relative to a lower
            level.
          </li>
          <li>
            <strong>Pumping:</strong> External energy source (optical, electrical)
            that excites atoms from ground state to a higher level, from which
            they quickly decay to the metastable state.
          </li>
        </ul>
      </ConceptBox>

      <ConceptBox title="Components of a Laser System">
        <div className="space-y-3 mt-2">
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-red-400 mb-1.5">1. Active Medium (Gain Medium)</h5>
            <p className="text-zinc-400 text-sm">
              Material that provides population inversion. Can be solid (ruby,
              Nd:YAG), gas (He-Ne, CO₂), liquid (dye), or semiconductor (diode
              laser).
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-red-400 mb-1.5">2. Pumping Mechanism</h5>
            <p className="text-zinc-400 text-sm">
              Energy source to achieve population inversion. Optical pumping
              (flashlamp), electrical discharge, chemical reactions, or current
              injection.
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-red-400 mb-1.5">3. Optical Resonator (Cavity)</h5>
            <p className="text-zinc-400 text-sm">
              Two mirrors facing each other. One fully reflecting, one partially
              transmitting. Light bounces back and forth, stimulating more
              emission with each pass. The partial mirror lets a fraction of
              the amplified light out as the laser beam.
            </p>
          </div>
        </div>
      </ConceptBox>

      <FormulaBox
        title="Laser Physics — Key Relations"
        formulas={[
          { label: "Einstein relation", math: "\\frac{A_{21}}{B_{21}} = \\frac{8\\pi h\\nu^3}{c^3}" },
          { label: "B symmetry", math: "B_{12} = B_{21}" },
          { label: "Rate of stimulated emission", math: "R_{\\text{stim}} = B_{21} \\cdot N_2 \\cdot u(\\nu)" },
          { label: "Population inversion condition", math: "N_2 > N_1 \\text{ (for net amplification)}" },
        ]}
        symbols={[
          { sym: "A_{21}", meaning: "Einstein coefficient for spontaneous emission", value: "s⁻¹" },
          { sym: "B_{21}", meaning: "Einstein coefficient for stimulated emission", value: "m³/(J·s²)" },
          { sym: "B_{12}", meaning: "Einstein coefficient for absorption", value: "m³/(J·s²)" },
          { sym: "h", meaning: "Planck's constant", value: "6.626×10⁻³⁴ J·s" },
          { sym: "\\nu", meaning: "Frequency of radiation", value: "Hz" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
          { sym: "R_{\\text{stim}}", meaning: "Rate of stimulated emission" },
          { sym: "N_2", meaning: "Number of atoms in excited state" },
          { sym: "N_1", meaning: "Number of atoms in lower state" },
          { sym: "u(\\nu)", meaning: "Spectral energy density", value: "J/m³·Hz" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Mnemonic — &quot;LAMP&quot; for laser components:</strong>{" "}
          <em>L</em>asing medium, <em>A</em>mplification (resonator/cavity),{" "}
          <em>M</em>etastable states, <em>P</em>umping mechanism.
        </p>
        <p className="mt-2">
          <strong>Story for stimulated emission:</strong> One photon walks past
          an excited atom and says &quot;come join me!&quot; The atom emits a{" "}
          <em>twin photon</em> — identical in every way. Now two photons pass
          the next excited atom, and each triggers another. This cascade is
          amplification.
        </p>
        <p className="mt-2">
          <strong>Key distinction:</strong> Spontaneous emission = random
          (like a flashlight). Stimulated emission = coherent (like a laser).
          The mirrors in the cavity ensure photons make many passes,
          amplifying the coherent light.
        </p>
        <p className="mt-2">
          <strong>Why 3/4 levels?</strong> In a 2-level system, at best you
          get N₂ = N₁ (saturation, no net gain). With 3+ levels, fast decay
          from level 3 → 2 (metastable) keeps N₂ high while N₁ stays low.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> Explain spontaneous and stimulated
            emission. Derive Einstein&apos;s A and B coefficients relation.
            (8–10 marks)
          </li>
          <li>
            <strong>🔥 Most asked:</strong> What is population inversion? Why
            is it necessary? Explain how a 3-level or 4-level laser achieves
            it. (8 marks)
          </li>
          <li>
            List the characteristics of laser light and compare with ordinary
            light.
          </li>
          <li>
            Draw and explain the components of a laser system. (5 marks)
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
