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

export default function QuantumTunneling() {
  return (
    <section id="quantum-tunneling" className="topic-section">
      <h3>
        3.5 — Quantum Mechanical Tunneling{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="Passing Through the Impossible" mostAsked>
        <p>
          In classical mechanics, a ball rolling toward a hill with insufficient
          energy just bounces back. In quantum mechanics, a particle{" "}
          <strong>can pass through a potential barrier</strong> even when its
          energy is <strong>less than the barrier height</strong>! This is{" "}
          <strong>quantum tunneling</strong> — one of the most dramatic
          consequences of wave mechanics.
        </p>
        <p className="mt-2">
          The wave function doesn&apos;t drop to zero inside the barrier — it{" "}
          <strong>decays exponentially</strong>. If the barrier is thin enough,
          there&apos;s a non-zero amplitude on the other side.
        </p>
      </ConceptBox>

      <DerivationBox title="Tunneling Through a Rectangular Barrier" mostAsked>
        <ol>
          <li>
            <p className="mb-1">
              <strong>Setup:</strong> Barrier of height <Latex math="V_0" /> and
              width <Latex math="L" /> from x = 0 to x = L. Particle with
              energy <Latex math="E < V_0" /> approaches from the left.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Region I (x &lt; 0):</strong> Free particle — incident +
              reflected waves:
            </p>
            <Latex math="\psi_I = Ae^{ikx} + Be^{-ikx}, \quad k = \frac{\sqrt{2mE}}{\hbar}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Region II (0 &lt; x &lt; L):</strong> Inside barrier —
              exponential decay:
            </p>
            <Latex math="\psi_{II} = Ce^{-\kappa x} + De^{\kappa x}, \quad \kappa = \frac{\sqrt{2m(V_0-E)}}{\hbar}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Region III (x &gt; L):</strong> Transmitted wave only:
            </p>
            <Latex math="\psi_{III} = Fe^{ikx}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Transmission coefficient:</strong> After matching boundary
              conditions at x = 0 and x = L (continuity of ψ and dψ/dx):
            </p>
            <Latex
              math="\boxed{T = \frac{|F|^2}{|A|^2} \approx e^{-2\kappa L} = \exp\!\left(-\frac{2L}{\hbar}\sqrt{2m(V_0 - E)}\right)}"
              display
            />
            <p className="text-xs text-zinc-500 mt-1">
              Approximate form valid when <Latex math="\kappa L \gg 1" /> (thick
              or high barrier).
            </p>
          </li>
        </ol>
      </DerivationBox>

      <ConceptBox title="Applications of Quantum Tunneling">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Alpha Decay</h5>
            <p className="text-zinc-400 text-sm">
              Alpha particles tunnel through the nuclear potential barrier to
              escape the nucleus. This explains radioactive half-lives.
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Tunnel Diode</h5>
            <p className="text-zinc-400 text-sm">
              Electrons tunnel through a thin depletion layer, enabling
              extremely fast switching in electronic circuits.
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">STM (Scanning Tunneling Microscope)</h5>
            <p className="text-zinc-400 text-sm">
              Electrons tunnel between a sharp tip and a surface. The tunneling
              current is exponentially sensitive to distance, enabling atomic
              resolution.
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Nuclear Fusion in Stars</h5>
            <p className="text-zinc-400 text-sm">
              Protons in the Sun tunnel through their mutual Coulomb barrier to
              fuse. Without tunneling, stars wouldn&apos;t shine!
            </p>
          </div>
        </div>
      </ConceptBox>

      <FormulaBox
        title="Tunneling Formulas"
        mostAsked
        formulas={[
          {
            label: "Transmission coefficient",
            math: "T \\approx e^{-2\\kappa L}, \\quad \\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}",
          },
          {
            label: "Reflection coefficient",
            math: "R = 1 - T",
          },
          {
            label: "Exact T",
            math: "T = \\frac{1}{1 + \\frac{V_0^2 \\sinh^2(\\kappa L)}{4E(V_0 - E)}}",
          },
        ]}
        symbols={[
          { sym: "T", meaning: "Transmission probability coefficient" },
          { sym: "R", meaning: "Reflection probability coefficient" },
          { sym: "\\kappa", meaning: "Decay constant inside barrier", value: "m⁻¹" },
          { sym: "L", meaning: "Barrier width", value: "m" },
          { sym: "m", meaning: "Particle mass", value: "kg" },
          { sym: "V_0", meaning: "Potential barrier height", value: "J" },
          { sym: "E", meaning: "Particle energy", value: "J" },
          { sym: "\\hbar", meaning: "Reduced Planck's constant", value: "1.055×10⁻³⁴ J·s" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Key insight:</strong> Tunneling probability depends
          exponentially on <Latex math="\kappa L" /> — it&apos;s{" "}
          <em>extremely sensitive</em> to barrier width L and the factor{" "}
          <Latex math="\sqrt{V_0 - E}" />. Double the barrier width →
          probability drops by <Latex math="e^{-2\kappa L}" /> (roughly squared).
        </p>
        <p className="mt-2">
          <strong>Mnemonic:</strong> &quot;Thin walls, light particles, small
          energy deficit → tunnel easily.&quot; The three factors that increase
          tunneling: thin barrier (small L), light particle (small m), small
          (V₀ − E).
        </p>
        <p className="mt-2">
          <strong>STM story:</strong> The current in an STM changes by roughly
          an order of magnitude for every 1 Å change in tip-surface distance.
          That&apos;s how exponentially sensitive tunneling is!
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> Define quantum tunneling. Derive the
            approximate transmission coefficient for a rectangular barrier. (8–10 marks)
          </li>
          <li>
            List and explain three applications of quantum tunneling. (5 marks)
          </li>
          <li>
            Numerical: &quot;An electron (E = 5 eV) encounters a barrier (V₀ =
            10 eV, L = 1 nm). Find the tunneling probability.&quot;
          </li>
          <li>
            Why is tunneling negligible for macroscopic objects?
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
