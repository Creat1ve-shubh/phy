import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function ThinFilmInterference() {
  return (
    <section id="thin-film-interference" className="topic-section">
      <h3>1.3 — Thin Film Interference</h3>

      <ConceptBox title="Why Do Soap Bubbles Show Colors?">
        <p>
          When light hits a thin transparent film (soap bubble, oil slick, coated
          lens), it partially reflects from the <strong>top surface</strong> and
          partially from the <strong>bottom surface</strong>. These two reflected
          beams interfere. The path difference depends on the{" "}
          <strong>film thickness</strong> <Latex math="t" />, its{" "}
          <strong>refractive index</strong> <Latex math="\mu" />, and the{" "}
          <strong>angle of refraction</strong> <Latex math="r" />. An additional
          phase shift of <Latex math="\pi" /> (half-wavelength) occurs when light
          reflects from a denser medium.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Path Difference in Thin Film (Reflected Light)">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Geometry:</strong> Light hits film of thickness{" "}
              <Latex math="t" /> and refractive index <Latex math="\mu" /> at
              angle of incidence <Latex math="i" />. It refracts at angle{" "}
              <Latex math="r" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Optical path:</strong> Ray 2 (reflected from bottom)
              travels an extra optical path inside the film. Using geometry:
            </p>
            <Latex
              math="\text{Optical path difference} = 2\mu t \cos r"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Phase change on reflection:</strong> Reflection from a
              denser medium introduces an additional path difference of{" "}
              <Latex math="\lambda/2" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Effective path difference (reflected light):</strong>
            </p>
            <Latex
              math="\boxed{\Delta = 2\mu t \cos r \pm \frac{\lambda}{2}}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Constructive</strong> (bright):
              <Latex math="2\mu t \cos r = \left(n + \tfrac{1}{2}\right)\lambda" display />
            </p>
            <p className="mb-1">
              <strong>Destructive</strong> (dark):
              <Latex math="2\mu t \cos r = n\lambda" display />
            </p>
          </li>
        </ol>
      </DerivationBox>

      <MemoryBox>
        <p>
          <strong>&quot;2μt cos r ± λ/2&quot;</strong> — memorise this core expression.
          The ±λ/2 comes from the phase flip at a denser boundary. For{" "}
          <em>reflected</em> light: bright when path difference = (n+½)λ (the
          extra half-wave makes total = nλ, constructive). For <em>transmitted</em>{" "}
          light: conditions swap!
        </p>
      </MemoryBox>

      <FormulaBox
        title="Thin Film Interference"
        formulas={[
          {
            label: "Path difference (reflected)",
            math: "\\Delta = 2\\mu t\\cos r \\pm \\frac{\\lambda}{2}",
          },
          {
            label: "Bright (reflected)",
            math: "2\\mu t\\cos r = \\left(n+\\tfrac{1}{2}\\right)\\lambda",
          },
          {
            label: "Dark (reflected)",
            math: "2\\mu t\\cos r = n\\lambda",
          },
        ]}
        note="For transmitted light, conditions for bright and dark are swapped."
        symbols={[
          { sym: "\\Delta", meaning: "Path difference", value: "m" },
          { sym: "\\mu", meaning: "Refractive index of film" },
          { sym: "t", meaning: "Thickness of film", value: "m" },
          { sym: "r", meaning: "Angle of refraction", value: "rad" },
          { sym: "\\lambda", meaning: "Wavelength of light in vacuum", value: "m" },
          { sym: "n", meaning: "Order of interference", value: "integer" },
        ]}
      />

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            Derivation of path difference <Latex math="2\mu t\cos r" /> is a
            top-priority question (5–8 marks). Draw the ray diagram!
          </li>
          <li>
            Why conditions for reflected and transmitted light are{" "}
            <strong>complementary</strong> — asked as short-answer.
          </li>
          <li>
            Numerical: given thickness, μ, and wavelength — determine order of
            fringe or color seen.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
