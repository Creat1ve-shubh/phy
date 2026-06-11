import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function DoubleSlitCombined() {
  return (
    <section id="double-slit-combined" className="topic-section">
      <h3>1.7 — Double-Slit: Combined Interference &amp; Diffraction</h3>

      <ConceptBox title="The Real Double-Slit Pattern">
        <p>
          In reality, each slit in Young&apos;s experiment has a{" "}
          <strong>finite width</strong> <Latex math="a" />. So the observed
          pattern is a <strong>combination</strong> of:
        </p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>
            <strong>Interference</strong> (from two slits, spacing{" "}
            <Latex math="d" />) → creates the fast oscillation{" "}
            <Latex math="\cos^2" />
          </li>
          <li>
            <strong>Diffraction</strong> (from each slit of width{" "}
            <Latex math="a" />) → creates the slow envelope{" "}
            <Latex math="(\sin\alpha/\alpha)^2" />
          </li>
        </ul>
        <p className="mt-2">
          The double-slit <strong>interference fringes</strong> are{" "}
          <em>modulated</em> by the single-slit <strong>diffraction envelope</strong>.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Combined Intensity">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Single-slit diffraction factor:</strong>
            </p>
            <Latex
              math="I_{\text{diff}} = I_0\left(\frac{\sin\alpha}{\alpha}\right)^2, \quad \alpha = \frac{\pi a \sin\theta}{\lambda}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Double-slit interference factor:</strong>
            </p>
            <Latex
              math="I_{\text{int}} = \cos^2\!\left(\frac{\delta}{2}\right), \quad \delta = \frac{2\pi d \sin\theta}{\lambda}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Combined intensity:</strong>
            </p>
            <Latex
              math="\boxed{I(\theta) = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2 \cos^2\!\left(\frac{\delta}{2}\right)}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Missing orders:</strong> When an interference maximum
              coincides with a diffraction minimum, that order is{" "}
              <strong>missing</strong>. This happens when:
            </p>
            <Latex math="\frac{d}{a} = \frac{m_{\text{int}}}{m_{\text{diff}}} = \text{integer ratio}" display />
            <p className="text-xs text-zinc-500">
              e.g., if <Latex math="d/a = 3" />, every 3rd interference order is
              missing.
            </p>
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="Combined Double-Slit Intensity"
        formulas={[
          {
            label: "Combined",
            math: "I = I_0\\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2 \\cos^2\\!\\left(\\frac{\\delta}{2}\\right)",
          },
          {
            label: "where",
            math: "\\alpha = \\frac{\\pi a \\sin\\theta}{\\lambda}, \\quad \\delta = \\frac{2\\pi d \\sin\\theta}{\\lambda}",
          },
          {
            label: "Missing orders",
            math: "m_{\\text{missing}} = \\frac{d}{a}, \\; \\frac{2d}{a}, \\; \\frac{3d}{a}, \\ldots",
          },
        ]}
        symbols={[
          { sym: "I", meaning: "Combined intensity", value: "W/m²" },
          { sym: "I_0", meaning: "Maximum central intensity", value: "W/m²" },
          { sym: "\\alpha", meaning: "Phase parameter for diffraction", value: "rad" },
          { sym: "\\delta", meaning: "Phase difference for interference", value: "rad" },
          { sym: "a", meaning: "Slit width", value: "m" },
          { sym: "d", meaning: "Slit separation", value: "m" },
          { sym: "\\theta", meaning: "Angular position", value: "rad" },
          { sym: "\\lambda", meaning: "Wavelength", value: "m" },
          { sym: "m", meaning: "Order of interference maximum" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Recipe:</strong> &quot;sinc² times cos²&quot; — the diffraction envelope
          (slow) multiplied by the interference oscillation (fast). Think of the
          diffraction pattern as a <em>hill</em> and the interference fringes as{" "}
          <em>grass blades</em> growing on that hill. Missing orders are where
          the hill touches zero — no grass can grow there.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            Derive the combined intensity expression — <strong>very important</strong>{" "}
            (8–10 marks).
          </li>
          <li>
            Explain the concept of <strong>missing orders</strong> with examples.
          </li>
          <li>
            Sketch: draw the interference fringes modulated by the diffraction
            envelope.
          </li>
          <li>
            Given d/a ratio, identify which orders are missing.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
