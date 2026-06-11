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

export default function WaveFunction() {
  return (
    <section id="wave-function" className="topic-section">
      <h3>3.1 — Wave Function &amp; Its Interpretation</h3>

      <ConceptBox title="What is the Wave Function?" mostAsked>
        <p>
          In quantum mechanics, a particle is described by a{" "}
          <strong>wave function</strong> <Latex math="\Psi(x, t)" />, a complex-valued
          function of position and time. Unlike classical mechanics (where you
          specify exact position and velocity), quantum mechanics gives you{" "}
          <strong>probabilities</strong>.
        </p>
        <p className="mt-2">
          <strong>Born&apos;s interpretation:</strong> The probability of
          finding the particle between <Latex math="x" /> and{" "}
          <Latex math="x + dx" /> at time <Latex math="t" /> is:
        </p>
        <Latex math="P(x, t)\,dx = |\Psi(x, t)|^2\,dx" display />
        <p className="mt-2">
          <Latex math="|\Psi|^2" /> is the <strong>probability density</strong>.
          The wave function itself has no direct physical meaning — only its
          modulus squared does.
        </p>
      </ConceptBox>

      <ConceptBox title="Properties of a Valid Wave Function">
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>Normalisation:</strong> Total probability must be 1:
            <Latex math="\int_{-\infty}^{+\infty} |\Psi(x,t)|^2\,dx = 1" display />
          </li>
          <li>
            <Latex math="\Psi" /> must be <strong>single-valued</strong> (one
            value per point).
          </li>
          <li>
            <Latex math="\Psi" /> and <Latex math="\partial\Psi/\partial x" />{" "}
            must be <strong>continuous</strong> everywhere.
          </li>
          <li>
            <Latex math="\Psi" /> must be <strong>finite</strong> (square-integrable).
          </li>
        </ul>
      </ConceptBox>

      <FormulaBox
        title="Wave Function Basics"
        formulas={[
          { label: "Probability density", math: "P(x) = |\\Psi(x,t)|^2" },
          { label: "Normalisation", math: "\\int_{-\\infty}^{+\\infty} |\\Psi|^2\\,dx = 1" },
          { label: "Expectation value of x", math: "\\langle x \\rangle = \\int \\Psi^*\\, x\\, \\Psi\\,dx" },
          { label: "Expectation value of p", math: "\\langle p \\rangle = \\int \\Psi^*\\left(-i\\hbar\\frac{\\partial}{\\partial x}\\right)\\Psi\\,dx" },
        ]}
        symbols={[
          { sym: "P(x)", meaning: "Probability density", value: "m⁻¹" },
          { sym: "\\Psi(x,t)", meaning: "Time-dependent wave function" },
          { sym: "\\Psi^*", meaning: "Complex conjugate of wave function" },
          { sym: "x", meaning: "Position", value: "m" },
          { sym: "\\langle x \\rangle", meaning: "Expectation value of position", value: "m" },
          { sym: "\\langle p \\rangle", meaning: "Expectation value of momentum", value: "kg·m/s" },
          { sym: "i", meaning: "Imaginary unit", value: "√-1" },
          { sym: "\\hbar", meaning: "Reduced Planck's constant", value: "1.055×10⁻³⁴ J·s" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Analogy:</strong> Think of <Latex math="\Psi" /> as a
          &quot;probability cloud.&quot; Where the cloud is dense ({" "}
          <Latex math="|\Psi|^2" /> large), you&apos;re more likely to find the
          particle. The electron in a hydrogen atom isn&apos;t &quot;orbiting&quot; — it&apos;s
          a fuzzy cloud with high density near the nucleus.
        </p>
        <p className="mt-2">
          <strong>Mnemonic for valid ψ:</strong> &quot;<em>SCFN</em>&quot; —
          Single-valued, Continuous, Finite, Normalised.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> What is Born&apos;s interpretation
            of the wave function? What are the conditions for a well-behaved
            wave function? (5 marks)
          </li>
          <li>
            Explain why <Latex math="\Psi" /> must be normalised.
          </li>
          <li>
            Given a wave function, check normalisation and find probability
            in a given region.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
