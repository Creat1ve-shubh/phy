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

export default function SchrodingerEquation() {
  return (
    <section id="schrodinger-equation" className="topic-section">
      <h3>
        3.2 — Time-Independent Schrödinger Equation{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="The Equation That Rules the Quantum World" mostAsked>
        <p>
          The <strong>Schrödinger equation</strong> is to quantum mechanics what
          Newton&apos;s second law is to classical mechanics. For stationary
          states (definite energy), we use the{" "}
          <strong>time-independent</strong> form:
        </p>
        <Latex
          math="\boxed{-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\,\psi = E\,\psi}"
          display
        />
        <p className="mt-2">
          This is an <strong>eigenvalue equation</strong>:{" "}
          <Latex math="\hat{H}\psi = E\psi" /> where <Latex math="\hat{H}" />{" "}
          is the Hamiltonian operator. The allowed energies{" "}
          <Latex math="E" /> are the eigenvalues, and the corresponding{" "}
          <Latex math="\psi(x)" /> are the eigenfunctions.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Time-Independent Schrödinger Equation" mostAsked>
        <ol>
          <li>
            <p className="mb-1">
              <strong>Start with a free-particle wave:</strong>{" "}
              <Latex math="\Psi(x,t) = Ae^{i(kx - \omega t)}" />
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Use de Broglie relations:</strong>{" "}
              <Latex math="p = \hbar k" /> and <Latex math="E = \hbar\omega" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Differentiate:</strong>{" "}
              <Latex math="\frac{\partial^2\Psi}{\partial x^2} = -k^2\Psi = -\frac{p^2}{\hbar^2}\Psi" />,
              and <Latex math="i\hbar\frac{\partial\Psi}{\partial t} = \hbar\omega\Psi = E\Psi" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Total energy:</strong>{" "}
              <Latex math="E = \frac{p^2}{2m} + V" />, so:
            </p>
            <Latex
              math="E\Psi = \frac{p^2}{2m}\Psi + V\Psi = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Separate time:</strong> Write{" "}
              <Latex math="\Psi(x,t) = \psi(x)e^{-iEt/\hbar}" />. The time
              part cancels, leaving:
            </p>
            <Latex
              math="\boxed{-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V(x)\psi = E\psi}"
              display
            />
          </li>
        </ol>
      </DerivationBox>

      <MemoryBox>
        <p>
          <strong>Structure of the equation:</strong> It&apos;s just{" "}
          <strong>KE + PE = Total E</strong> in operator form.{" "}
          <Latex math="-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}" /> is the kinetic
          energy operator, <Latex math="V(x)" /> is potential energy.
        </p>
        <p className="mt-2">
          <strong>Mnemonic:</strong> &quot;minus h-bar-squared over 2m, d²ψ/dx²,
          plus V·ψ = E·ψ&quot; — chant it like a spell until it sticks. The
          minus sign comes from the double derivative of <Latex math="e^{ikx}" />.
        </p>
      </MemoryBox>

      <FormulaBox
        title="Schrödinger Equation"
        mostAsked
        formulas={[
          {
            label: "Time-independent",
            math: "-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + V(x)\\psi = E\\psi",
          },
          {
            label: "Time-dependent",
            math: "i\\hbar\\frac{\\partial\\Psi}{\\partial t} = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2\\Psi}{\\partial x^2} + V\\Psi",
          },
          {
            label: "Hamiltonian operator",
            math: "\\hat{H} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2} + V(x)",
          },
        ]}
        symbols={[
          { sym: "\\hbar", meaning: "Reduced Planck's constant", value: "1.055×10⁻³⁴ J·s" },
          { sym: "m", meaning: "Mass of the particle", value: "kg" },
          { sym: "\\psi", meaning: "Time-independent wave function" },
          { sym: "x", meaning: "Position", value: "m" },
          { sym: "V(x)", meaning: "Potential energy function", value: "J" },
          { sym: "E", meaning: "Total energy (eigenvalue)", value: "J" },
          { sym: "i", meaning: "Imaginary unit", value: "√-1" },
          { sym: "\\Psi", meaning: "Time-dependent wave function" },
          { sym: "t", meaning: "Time", value: "s" },
          { sym: "\\hat{H}", meaning: "Hamiltonian operator" },
        ]}
      />

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> Derive the time-independent
            Schrödinger equation starting from the de Broglie hypothesis. (5–8 marks)
          </li>
          <li>
            State the physical significance of each term in the equation.
          </li>
          <li>
            Explain the eigenvalue nature: why only certain energies are allowed.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
