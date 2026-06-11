import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function SingleSlitDiffraction() {
  return (
    <section id="single-slit-diffraction" className="topic-section">
      <h3>1.5 — Single-Slit Diffraction</h3>

      <ConceptBox title="Diffraction — Light Bends Around Edges">
        <p>
          Diffraction is the <strong>bending and spreading</strong> of waves when
          they encounter an obstacle or aperture comparable in size to their
          wavelength. Unlike interference (two discrete sources), diffraction
          involves a <strong>continuous distribution of sources</strong> across
          the aperture. According to Huygens&apos; principle, every point on the
          wavefront in the slit acts as a secondary source, and these wavelets
          interfere with each other.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Minima Positions in Single-Slit Diffraction">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Setup:</strong> A slit of width <Latex math="a" /> is
              illuminated by monochromatic plane waves. We observe the pattern at
              angle <Latex math="\theta" /> on a distant screen.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Divide the slit</strong> into <Latex math="N" /> infinitesimal
              strips. Each strip acts as a Huygens source. The path difference
              between the top and bottom of the slit is{" "}
              <Latex math="a\sin\theta" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>First minimum:</strong> Divide the slit into{" "}
              <strong>two halves</strong>. If the path difference between
              corresponding points in each half is <Latex math="\lambda/2" />,
              they cancel pairwise:
            </p>
            <Latex math="\frac{a}{2}\sin\theta = \frac{\lambda}{2} \implies a\sin\theta = \lambda" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>General minima:</strong> Divide into 2m equal parts:
            </p>
            <Latex math="\boxed{a\sin\theta = m\lambda \quad (m = \pm1, \pm2, \ldots)}" display />
            <p className="text-xs text-zinc-500">
              Note: <Latex math="m = 0" /> is the central <em>maximum</em>, not
              a minimum!
            </p>
          </li>
        </ol>
      </DerivationBox>

      <h4 className="text-base font-semibold text-zinc-200 mt-8 mb-3">
        Intensity Distribution
      </h4>

      <DerivationBox title="Derivation — Intensity via Phasor Method">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Total phase difference</strong> across the slit:
            </p>
            <Latex math="\Phi = \frac{2\pi}{\lambda}\,a\sin\theta" display />
          </li>
          <li>
            <p className="mb-1">
              Define <Latex math="\alpha = \Phi/2 = \frac{\pi a \sin\theta}{\lambda}" />.
              The <Latex math="N" /> phasors (each of amplitude{" "}
              <Latex math="dE" />) form an arc of a circle. The resultant
              amplitude is the <strong>chord</strong> of this arc:
            </p>
            <Latex math="E_\theta = E_0 \frac{\sin\alpha}{\alpha}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Intensity:</strong>
            </p>
            <Latex
              math="\boxed{I(\theta) = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2, \quad \alpha = \frac{\pi a \sin\theta}{\lambda}}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Central maximum:</strong> At <Latex math="\theta = 0" />,{" "}
              <Latex math="\alpha \to 0" />, and{" "}
              <Latex math="\sin\alpha/\alpha \to 1" />, so{" "}
              <Latex math="I = I_0" /> (maximum intensity).
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Angular half-width</strong> of central maximum:{" "}
              <Latex math="\theta_1 = \sin^{-1}(\lambda/a) \approx \lambda/a" />.
              The <em>full width</em> is <Latex math="2\lambda/a" />.
            </p>
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="Single-Slit Diffraction"
        formulas={[
          { label: "Minima", math: "a\\sin\\theta = m\\lambda \\quad (m = \\pm1, \\pm2, \\ldots)" },
          {
            label: "Intensity",
            math: "I = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2, \\quad \\alpha = \\frac{\\pi a \\sin\\theta}{\\lambda}",
          },
          {
            label: "Central max half-width",
            math: "\\theta_{1} \\approx \\frac{\\lambda}{a}",
          },
          {
            label: "Secondary maxima (approx.)",
            math: "a\\sin\\theta \\approx \\left(m + \\tfrac{1}{2}\\right)\\lambda",
          },
        ]}
        symbols={[
          { sym: "a", meaning: "Slit width", value: "m" },
          { sym: "\\theta", meaning: "Diffraction angle", value: "rad" },
          { sym: "m", meaning: "Order of minimum/maximum", value: "integer" },
          { sym: "\\lambda", meaning: "Wavelength of light", value: "m" },
          { sym: "I", meaning: "Intensity at angle θ", value: "W/m²" },
          { sym: "I_0", meaning: "Maximum intensity (central max)", value: "W/m²" },
          { sym: "\\alpha", meaning: "Phase parameter", value: "rad" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>sinc² function:</strong> The intensity is{" "}
          <Latex math="(\sin\alpha/\alpha)^2" /> — called the{" "}
          <strong>sinc² pattern</strong>. Zeros at <Latex math="\alpha = m\pi" />{" "}
          → <Latex math="a\sin\theta = m\lambda" />. Remember: minima are at{" "}
          <strong>integer</strong> multiples of λ (not half-integers). The central
          peak is <strong>twice as wide</strong> as the secondary peaks.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            Derive <Latex math="I(\theta) = I_0(\sin\alpha/\alpha)^2" /> using
            the phasor method — <strong>top exam question</strong> (10 marks).
          </li>
          <li>
            Show that minima occur at <Latex math="a\sin\theta = m\lambda" />.
          </li>
          <li>
            Numericals: find angular position of 2nd minimum, or width of
            central maximum.
          </li>
          <li>
            Compare single-slit diffraction with double-slit interference
            pattern.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
