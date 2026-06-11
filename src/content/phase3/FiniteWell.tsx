import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function FiniteWell() {
  return (
    <section id="finite-well" className="topic-section">
      <h3>3.4 — Particle in a Finite Potential Well</h3>

      <ConceptBox title="What Changes with Finite Walls?">
        <p>
          In a realistic scenario, the walls aren&apos;t infinitely high. The
          potential is:
        </p>
        <Latex
          math="V(x) = \begin{cases} 0 & 0 < x < L \\ V_0 & \text{otherwise} \end{cases}"
          display
        />
        <p className="mt-2">
          The big difference from the infinite well: the wave function{" "}
          <strong>doesn&apos;t vanish abruptly</strong> at the walls. Instead,
          it <strong>leaks exponentially</strong> into the classically forbidden
          region (where <Latex math="E < V_0" />). The particle has a nonzero
          probability of being found <em>outside</em> the box!
        </p>
      </ConceptBox>

      <DerivationBox title="Solution Structure">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Inside the well (0 &lt; x &lt; L):</strong> Same as
              infinite well — oscillatory solution:
            </p>
            <Latex math="\psi_{\text{in}} = A\sin(kx) + B\cos(kx), \quad k = \frac{\sqrt{2mE}}{\hbar}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Outside the well (x &lt; 0 and x &gt; L):</strong> The
              Schrödinger equation becomes:
            </p>
            <Latex
              math="\frac{d^2\psi}{dx^2} = \kappa^2\psi, \quad \kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}"
              display
            />
            <p className="text-zinc-400 mt-1">
              Solutions: <Latex math="\psi = Ce^{-\kappa x}" /> (for x &gt; L) and{" "}
              <Latex math="\psi = De^{\kappa x}" /> (for x &lt; 0). The
              exponentially growing solutions are rejected to keep{" "}
              <Latex math="\psi" /> finite.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Boundary conditions:</strong> At x = 0 and x = L, both{" "}
              <Latex math="\psi" /> and <Latex math="d\psi/dx" /> must be
              continuous. This gives <strong>transcendental equations</strong>{" "}
              that can only be solved graphically or numerically.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Key results:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4 text-zinc-400">
              <li>
                Finite number of bound states (unlike infinite well which has
                infinitely many).
              </li>
              <li>
                Energy levels are <strong>slightly lower</strong> than
                corresponding infinite well levels (wave function extends into
                the walls → effectively larger box).
              </li>
              <li>
                There is always <strong>at least one</strong> bound state.
              </li>
            </ul>
          </li>
        </ol>
      </DerivationBox>

      <ConceptBox title="Penetration Depth">
        <p>
          The characteristic distance the wave function extends into the
          forbidden region is the <strong>penetration depth</strong>:
        </p>
        <Latex
          math="\delta = \frac{1}{\kappa} = \frac{\hbar}{\sqrt{2m(V_0 - E)}}"
          display
        />
        <p className="mt-2">
          Larger <Latex math="(V_0 - E)" /> → smaller penetration (stronger
          walls block better). Lighter particles penetrate further. This
          penetration into classically forbidden regions is a purely quantum
          phenomenon — and it&apos;s the precursor to <strong>quantum
          tunneling</strong>.
        </p>
      </ConceptBox>

      <FormulaBox
        title="Finite Well Formulas"
        formulas={[
          { label: "Inside wave number", math: "k = \\frac{\\sqrt{2mE}}{\\hbar}" },
          { label: "Decay constant", math: "\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}" },
          { label: "Penetration depth", math: "\\delta = \\frac{1}{\\kappa} = \\frac{\\hbar}{\\sqrt{2m(V_0 - E)}}" },
          { label: "Bound state condition", math: "k\\tan(kL/2) = \\kappa \\text{ (symmetric states)}" },
        ]}
        symbols={[
          { sym: "k", meaning: "Wave number inside the well", value: "rad/m" },
          { sym: "\\kappa", meaning: "Decay constant outside the well", value: "m⁻¹" },
          { sym: "m", meaning: "Mass of the particle", value: "kg" },
          { sym: "E", meaning: "Energy of the particle", value: "J" },
          { sym: "\\hbar", meaning: "Reduced Planck's constant", value: "1.055×10⁻³⁴ J·s" },
          { sym: "V_0", meaning: "Potential barrier height", value: "J" },
          { sym: "\\delta", meaning: "Penetration depth", value: "m" },
          { sym: "L", meaning: "Width of the potential well", value: "m" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Comparison trick:</strong> Infinite well → ψ = 0 at walls,
          energies ∝ n². Finite well → ψ leaks outside, energies slightly
          lower, fewer bound states. Think of it as &quot;softening the
          boundaries.&quot;
        </p>
        <p className="mt-2">
          <strong>Physical intuition:</strong> The wave function tail outside
          the well means the effective box size is <em>larger</em> than L.
          Larger box → lower energies. The deeper the well (<Latex math="V_0" /> large),
          the more it behaves like an infinite well.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            Compare and contrast infinite and finite potential wells — wave
            functions, energy levels, and number of bound states. (5–8 marks)
          </li>
          <li>
            Write down the form of ψ in all three regions and state boundary
            conditions. (5 marks)
          </li>
          <li>
            Define penetration depth and explain its physical significance.
          </li>
          <li>
            Why does a finite well always have at least one bound state?
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
