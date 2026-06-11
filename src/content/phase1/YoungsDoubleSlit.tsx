import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function YoungsDoubleSlit() {
  return (
    <section id="youngs-double-slit" className="topic-section">
      <h3>1.2 — Young&apos;s Double Slit Interference</h3>

      <ConceptBox title="The Experiment That Proved Light is a Wave">
        <p>
          Thomas Young&apos;s 1801 experiment is beautifully simple: shine
          monochromatic light through <strong>two narrow slits</strong> separated
          by distance <Latex math="d" />, and observe the pattern on a screen at
          distance <Latex math="D" /> away. You see alternating bright and dark
          bands — <strong>interference fringes</strong>. This happens because
          light from each slit travels a slightly different path length to each
          point on the screen. Where the path difference is a whole number of
          wavelengths, you get a bright fringe; where it&apos;s a half-wavelength
          off, you get a dark fringe.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Fringe Width (β)">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Setup:</strong> Two slits S₁ and S₂ separated by{" "}
              <Latex math="d" />, screen at distance <Latex math="D \gg d" />.
              Point P on screen at distance <Latex math="y" /> from the central
              axis.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Path difference:</strong> For small angles{" "}
              <Latex math="\theta" />, the path difference between the two rays
              reaching P is:
            </p>
            <Latex math="\Delta = d\sin\theta \approx d\tan\theta = \frac{d\,y}{D}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Bright fringe condition:</strong>{" "}
              <Latex math="\Delta = n\lambda" />, so:
            </p>
            <Latex math="y_n = \frac{n\lambda D}{d} \quad (n = 0, \pm1, \pm2, \ldots)" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Fringe width:</strong> The spacing between consecutive
              bright (or dark) fringes:
            </p>
            <Latex math="\boxed{\beta = y_{n+1} - y_n = \frac{\lambda D}{d}}" display />
          </li>
        </ol>
      </DerivationBox>

      <MemoryBox>
        <p>
          <strong>&quot;λD over d&quot;</strong> — remember it as &quot;Light times
          Distance divided by slit gap.&quot; Bigger wavelength → wider fringes.
          Bigger D → wider fringes. Bigger d → narrower fringes. This makes
          physical sense: move the screen farther away, the pattern spreads out.
        </p>
      </MemoryBox>

      <h4 className="text-base font-semibold text-zinc-200 mt-8 mb-3">
        Intensity Distribution (Phasor Method)
      </h4>

      <ConceptBox title="Phasor Addition of Two Waves">
        <p>
          Each slit produces a wave of amplitude <Latex math="E_0" />. We
          represent them as <strong>phasors</strong> (rotating vectors). The
          phase difference between them is{" "}
          <Latex math="\phi = \frac{2\pi}{\lambda}\Delta = \frac{2\pi d \sin\theta}{\lambda}" />
          . The resultant amplitude is found by adding two phasors with angle{" "}
          <Latex math="\phi" /> between them.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Intensity via Phasor Method">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Two phasors:</strong>{" "}
              <Latex math="E_1 = E_0" /> and{" "}
              <Latex math="E_2 = E_0 e^{i\phi}" />
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Resultant:</strong>
            </p>
            <Latex
              math="E_R = E_0 + E_0 e^{i\phi} = E_0(1 + e^{i\phi}) = 2E_0 \cos\!\left(\frac{\phi}{2}\right) e^{i\phi/2}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Resultant amplitude:</strong>{" "}
              <Latex math="|E_R| = 2E_0\cos(\phi/2)" />
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Intensity</strong> (∝ amplitude²):
            </p>
            <Latex math="\boxed{I = 4I_0 \cos^2\!\left(\frac{\phi}{2}\right)}" display />
            <p className="text-xs text-zinc-500 mt-1">
              where <Latex math="I_0 = E_0^2" /> is the intensity from one slit
              and <Latex math="\phi = \frac{2\pi d\sin\theta}{\lambda}" />.
            </p>
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="Young's Double Slit — Summary"
        formulas={[
          { label: "Path difference", math: "\\Delta = d\\sin\\theta \\approx \\frac{dy}{D}" },
          { label: "Bright fringes", math: "d\\sin\\theta = n\\lambda \\quad (n = 0, \\pm1, \\pm2 \\ldots)" },
          { label: "Dark fringes", math: "d\\sin\\theta = \\left(n + \\tfrac{1}{2}\\right)\\lambda" },
          { label: "Fringe width", math: "\\beta = \\frac{\\lambda D}{d}" },
          { label: "Intensity", math: "I = 4I_0\\cos^2\\!\\left(\\frac{\\phi}{2}\\right), \\quad \\phi = \\frac{2\\pi d\\sin\\theta}{\\lambda}" },
        ]}
        symbols={[
          { sym: "\\Delta", meaning: "Path difference", value: "m" },
          { sym: "d", meaning: "Slit separation", value: "m" },
          { sym: "\\theta", meaning: "Angular position", value: "rad" },
          { sym: "y", meaning: "Position on screen", value: "m" },
          { sym: "D", meaning: "Distance to screen", value: "m" },
          { sym: "n", meaning: "Order of fringe", value: "integer" },
          { sym: "\\lambda", meaning: "Wavelength", value: "m" },
          { sym: "\\beta", meaning: "Fringe width", value: "m" },
          { sym: "I", meaning: "Resultant intensity", value: "W/m²" },
          { sym: "I_0", meaning: "Intensity of one slit", value: "W/m²" },
          { sym: "\\phi", meaning: "Phase difference", value: "rad" },
        ]}
      />

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Derivation of fringe width</strong> β = λD/d is a guaranteed
            5–8 mark question. Draw the diagram clearly.
          </li>
          <li>
            <strong>Phasor derivation</strong> of{" "}
            <Latex math="I = 4I_0\cos^2(\phi/2)" /> — often asked as
            &quot;derive intensity distribution.&quot;
          </li>
          <li>
            Numericals: &quot;If d = 0.1 mm, D = 1 m, λ = 600 nm, find β&quot; — plug
            and compute.
          </li>
          <li>
            Conceptual: &quot;What happens to fringe width if the experiment is
            performed in water?&quot; (λ decreases → β decreases.)
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
