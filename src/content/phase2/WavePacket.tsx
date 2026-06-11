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

export default function WavePacket() {
  return (
    <section id="wave-packet" className="topic-section">
      <h3>2.5 — Quantum Particle: Wave Packets &amp; Velocities</h3>

      <ConceptBox title="Why a Single Wave Won't Do">
        <p>
          A de Broglie wave <Latex math="\psi = A\sin(kx - \omega t)" /> is
          infinitely extended in space — it tells you the wavelength and
          frequency of the particle but gives <strong>no information about
          where the particle is</strong>. To represent a{" "}
          <strong>localised particle</strong>, we need a{" "}
          <strong>wave packet</strong>: a superposition of many waves with
          slightly different frequencies, whose amplitudes add constructively
          in a small region and destructively elsewhere.
        </p>
      </ConceptBox>

      <ConceptBox title="Phase Velocity vs Group Velocity" mostAsked>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          <div className="glass rounded-xl p-5">
            <h5 className="font-semibold text-indigo-400 mb-2">Phase Velocity (<Latex math="v_p" />)</h5>
            <p className="text-zinc-400">
              The velocity of a single wavefront (constant phase point):
            </p>
            <Latex math="v_p = \frac{\omega}{k} = \frac{\lambda\nu}{1} = \nu\lambda" display />
            <p className="text-zinc-500 text-xs mt-1">
              For a de Broglie wave: <Latex math="v_p = E/p = c^2/v" /> — greater than c!
              But this doesn&apos;t carry information.
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <h5 className="font-semibold text-emerald-400 mb-2">Group Velocity (<Latex math="v_g" />)</h5>
            <p className="text-zinc-400">
              The velocity of the <strong>envelope</strong> (wave packet as a whole):
            </p>
            <Latex math="v_g = \frac{d\omega}{dk}" display />
            <p className="text-zinc-500 text-xs mt-1">
              This equals the <strong>particle velocity</strong>: <Latex math="v_g = v" />.
              Information and energy travel at the group velocity.
            </p>
          </div>
        </div>
      </ConceptBox>

      <DerivationBox title="Derivation — Relations Between vₚ, vg, and Particle Velocity" mostAsked>
        <ol>
          <li>
            <p className="mb-1">
              <strong>Phase velocity:</strong> For a de Broglie wave,{" "}
              <Latex math="\omega = E/\hbar" /> and <Latex math="k = p/\hbar" />, so:
            </p>
            <Latex math="v_p = \frac{\omega}{k} = \frac{E}{p}" display />
            <p className="text-xs text-zinc-500 mt-1">
              Using <Latex math="E = mc^2/\sqrt{1-v^2/c^2}" /> and{" "}
              <Latex math="p = mv/\sqrt{1-v^2/c^2}" />: <Latex math="v_p = c^2/v > c" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Group velocity:</strong>{" "}
              <Latex math="v_g = d\omega/dk = dE/dp" />. Using{" "}
              <Latex math="E^2 = p^2c^2 + m^2c^4" />, differentiate:
            </p>
            <Latex math="2E\,dE = 2pc^2\,dp \implies \frac{dE}{dp} = \frac{pc^2}{E} = v" display />
            <p className="mb-1">
              So <Latex math="\boxed{v_g = v}" /> — the group velocity equals the
              particle velocity!
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Fundamental relation:</strong>
            </p>
            <Latex math="\boxed{v_p \cdot v_g = c^2}" display />
            <p className="text-xs text-zinc-500">
              Since <Latex math="v_g = v < c" />, we have <Latex math="v_p = c^2/v > c" />.
              Phase velocity exceeds <em>c</em> but carries no information.
            </p>
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="Wave Packet Relations"
        formulas={[
          { label: "Phase velocity", math: "v_p = \\frac{\\omega}{k} = \\frac{E}{p} = \\frac{c^2}{v}" },
          { label: "Group velocity", math: "v_g = \\frac{d\\omega}{dk} = \\frac{dE}{dp} = v" },
          { label: "Relation", math: "v_p \\cdot v_g = c^2" },
          { label: "Non-relativistic limit", math: "v_p = \\frac{v}{2}, \\quad v_g = v" },
        ]}
        note="Non-relativistic: E = p²/2m, so vₚ = p/2m = v/2 and vg = p/m = v."
        symbols={[
          { sym: "v_p", meaning: "Phase velocity", value: "m/s" },
          { sym: "\\omega", meaning: "Angular frequency", value: "rad/s" },
          { sym: "k", meaning: "Wave number", value: "rad/m" },
          { sym: "E", meaning: "Energy", value: "J" },
          { sym: "p", meaning: "Momentum", value: "kg·m/s" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
          { sym: "v", meaning: "Particle velocity", value: "m/s" },
          { sym: "v_g", meaning: "Group velocity", value: "m/s" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Analogy:</strong> Imagine a group of runners (individual
          waves). Each runner has their own speed (phase velocity). But the
          &quot;centre of the pack&quot; moves at the group velocity — that&apos;s
          where the particle actually is.
        </p>
        <p className="mt-2">
          <strong>Key pattern:</strong> <Latex math="v_p \cdot v_g = c^2" /> is
          elegant. Since a particle moves slower than light (<Latex math="v_g < c" />),
          the phase velocity must be faster (<Latex math="v_p > c" />). But don&apos;t
          panic — <em>no information travels at v_p</em>.
        </p>
        <p className="mt-2">
          <strong>Mnemonic:</strong> &quot;<em>Group</em> velocity = <em>genuine</em>{" "}
          particle velocity&quot; (both start with &apos;G&apos;).
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> Define phase and group velocity.
            Show that <Latex math="v_g = v" /> (particle velocity) and derive
            <Latex math="v_p \cdot v_g = c^2" />. (8 marks)
          </li>
          <li>
            Explain why a single de Broglie wave cannot represent a localised
            particle — why wave packets are needed.
          </li>
          <li>
            Numerical: Find <Latex math="v_p" /> and <Latex math="v_g" /> for
            an electron with KE = 10 eV.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
