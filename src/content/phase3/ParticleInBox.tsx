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

export default function ParticleInBox() {
  return (
    <section id="particle-in-box" className="topic-section">
      <h3>
        3.3 — Particle in a Box (Infinite Potential Well){" "}
        <MostAskedBadge label="Most Asked Derivation" />
      </h3>

      <ConceptBox title="The Simplest Quantum System" mostAsked>
        <p>
          Consider a particle of mass <Latex math="m" /> confined to a{" "}
          <strong>one-dimensional box</strong> of length <Latex math="L" /> with
          infinitely high walls. The potential is:
        </p>
        <Latex
          math="V(x) = \begin{cases} 0 & 0 < x < L \\ \infty & \text{otherwise} \end{cases}"
          display
        />
        <p className="mt-2">
          Inside the box, the particle is free. Outside, the wave function must
          be <strong>zero</strong> (infinite potential = impenetrable walls).
          The boundary conditions force the wave function into standing wave
          patterns — only certain wavelengths (and hence energies) are allowed.
        </p>
      </ConceptBox>

      <DerivationBox title="Full Derivation — Energy Levels & Wave Functions" mostAsked>
        <ol>
          <li>
            <p className="mb-1">
              <strong>Schrödinger equation inside the box</strong> (V = 0):
            </p>
            <Latex
              math="-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} = E\psi \implies \frac{d^2\psi}{dx^2} = -k^2\psi, \quad k = \frac{\sqrt{2mE}}{\hbar}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>General solution:</strong>
            </p>
            <Latex math="\psi(x) = A\sin(kx) + B\cos(kx)" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Boundary condition at x = 0:</strong>{" "}
              <Latex math="\psi(0) = 0 \implies B = 0" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Boundary condition at x = L:</strong>{" "}
              <Latex math="\psi(L) = A\sin(kL) = 0" />. Since{" "}
              <Latex math="A \neq 0" />, we need:
            </p>
            <Latex math="kL = n\pi \implies k_n = \frac{n\pi}{L} \quad (n = 1, 2, 3, \ldots)" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Quantized energies:</strong> From{" "}
              <Latex math="k = \sqrt{2mE}/\hbar" />:
            </p>
            <Latex
              math="\boxed{E_n = \frac{n^2\pi^2\hbar^2}{2mL^2} = \frac{n^2 h^2}{8mL^2} \quad (n = 1, 2, 3, \ldots)}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Wave functions:</strong>
            </p>
            <Latex math="\psi_n(x) = A\sin\!\left(\frac{n\pi x}{L}\right)" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Normalisation:</strong>{" "}
              <Latex math="\int_0^L |A|^2 \sin^2(n\pi x/L)\,dx = 1" /> gives:
            </p>
            <Latex
              math="\boxed{\psi_n(x) = \sqrt{\frac{2}{L}}\sin\!\left(\frac{n\pi x}{L}\right)}"
              display
            />
          </li>
        </ol>
      </DerivationBox>

      <ConceptBox title="Key Features">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Energy is quantized:</strong>{" "}
            <Latex math="E_n \propto n^2" /> — the energy levels grow as the
            square of the quantum number.
          </li>
          <li>
            <strong>Zero-point energy:</strong> The lowest energy is{" "}
            <Latex math="E_1 = h^2/(8mL^2) \neq 0" />. The particle can
            never be at rest — a direct consequence of the uncertainty
            principle.
          </li>
          <li>
            <strong>Nodes:</strong> The nth state has <Latex math="(n-1)" />{" "}
            nodes (points where <Latex math="\psi = 0" />) inside the box.
          </li>
          <li>
            <strong>Orthogonality:</strong>{" "}
            <Latex math="\int_0^L \psi_m \psi_n\,dx = 0" /> for{" "}
            <Latex math="m \neq n" />.
          </li>
        </ul>
      </ConceptBox>

      <FormulaBox
        title="Particle in a Box — Master Formulas"
        mostAsked
        formulas={[
          {
            label: "Energy levels",
            math: "E_n = \\frac{n^2 h^2}{8mL^2} = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}",
          },
          {
            label: "Wave functions",
            math: "\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)",
          },
          {
            label: "Energy ratio",
            math: "E_n = n^2 E_1",
          },
          {
            label: "Energy gap",
            math: "\\Delta E_{n \\to n+1} = (2n+1)E_1",
          },
        ]}
        symbols={[
          { sym: "E_n", meaning: "Energy of the nth state", value: "J or eV" },
          { sym: "n", meaning: "Quantum number", value: "1, 2, 3, ..." },
          { sym: "h", meaning: "Planck's constant", value: "6.626×10⁻³⁴ J·s" },
          { sym: "m", meaning: "Mass of the particle", value: "kg" },
          { sym: "L", meaning: "Length of the box", value: "m" },
          { sym: "\\hbar", meaning: "Reduced Planck's constant", value: "1.055×10⁻³⁴ J·s" },
          { sym: "\\psi_n(x)", meaning: "Wave function of the nth state" },
          { sym: "x", meaning: "Position within the box", value: "0 ≤ x ≤ L" },
          { sym: "E_1", meaning: "Ground state energy (Zero-point energy)", value: "J or eV" },
          { sym: "\\Delta E", meaning: "Energy difference between states", value: "J or eV" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Mnemonic for energy:</strong> &quot;n-squared h-squared over
          8mL-squared&quot; — both numerator and denominator have squares.
          Think &quot;<em>n²h² / 8mL²</em>&quot; and you&apos;ll never forget it.
        </p>
        <p className="mt-2">
          <strong>Pattern recognition:</strong> The wave functions are just
          standing waves on a string fixed at both ends! The n-th harmonic has
          n half-wavelengths fitting in length L:{" "}
          <Latex math="L = n(\lambda/2)" />, so{" "}
          <Latex math="\lambda_n = 2L/n" />.
        </p>
        <p className="mt-2">
          <strong>Quick check:</strong> Bigger box (larger L) → lower energies
          (more &quot;room&quot; → less confinement → less uncertainty in x →
          less minimum momentum). Heavier particle → lower energies too.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥🔥 Top exam question:</strong> Derive the energy eigenvalues
            and normalised wave functions for a particle in a 1D infinite potential
            well. (10–12 marks — practically guaranteed)
          </li>
          <li>
            Sketch <Latex math="\psi_n" /> and <Latex math="|\psi_n|^2" /> for
            n = 1, 2, 3. Mark nodes.
          </li>
          <li>
            Numerical: &quot;An electron is in a 1D box of length 1 Å. Find the
            energies of the first three levels in eV.&quot;
          </li>
          <li>
            Explain why E₁ ≠ 0 (zero-point energy) using the uncertainty
            principle.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
