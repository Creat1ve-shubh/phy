import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function NewtonsRings() {
  return (
    <section id="newtons-rings" className="topic-section">
      <h3>1.4 — Newton&apos;s Rings</h3>

      <ConceptBox title="Rings from a Curved Surface">
        <p>
          Place a plano-convex lens (flat side up) on a flat glass plate. The air
          gap between them varies with distance from the contact point, creating a
          <strong> wedge-shaped thin film of air</strong>. When monochromatic light
          is shone from above, you see <strong>concentric circular rings</strong>{" "}
          (alternating bright and dark) centered at the point of contact. These
          are Newton&apos;s Rings — a beautiful demonstration of thin film
          interference in reflected light.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Radius of the nth Dark Ring">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Air film thickness:</strong> At a distance{" "}
              <Latex math="r" /> from the centre, the air gap thickness{" "}
              <Latex math="t" /> for a lens of radius of curvature{" "}
              <Latex math="R" /> is:
            </p>
            <Latex math="t = \frac{r^2}{2R}" display />
            <p className="text-xs text-zinc-500">
              (Using the sagitta approximation for <Latex math="r \ll R" />)
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Path difference (reflected light):</strong> With{" "}
              <Latex math="\mu = 1" /> (air) and near-normal incidence:
            </p>
            <Latex math="\Delta = 2t + \frac{\lambda}{2} = \frac{r^2}{R} + \frac{\lambda}{2}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Dark ring condition:</strong>{" "}
              <Latex math="\Delta = n\lambda" /> (destructive for reflected):
            </p>
            <Latex math="\frac{r_n^2}{R} + \frac{\lambda}{2} = n\lambda \implies \frac{r_n^2}{R} = \left(n - \frac{1}{2}\right)\lambda" display />
            <p className="text-xs text-zinc-500 mb-2">
              Wait — for <strong>dark rings</strong> in reflected light, the
              condition is <Latex math="2t = n\lambda" /> (net destructive after
              accounting for the λ/2 phase change). This gives:
            </p>
            <Latex math="\boxed{r_n = \sqrt{n\lambda R}}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Diameter form:</strong>{" "}
              <Latex math="D_n = 2r_n = 2\sqrt{n\lambda R}" />, so:
            </p>
            <Latex math="\boxed{D_n^2 = 4n\lambda R}" display />
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="Newton's Rings Formulas"
        formulas={[
          { label: "Air film thickness", math: "t = \\frac{r^2}{2R}" },
          {
            label: "Dark ring radius",
            math: "r_n = \\sqrt{n\\lambda R} \\quad (n = 0, 1, 2, \\ldots)",
          },
          {
            label: "Bright ring radius",
            math: "r_n = \\sqrt{\\left(n + \\tfrac{1}{2}\\right)\\lambda R}",
          },
          {
            label: "Diameter squared (dark)",
            math: "D_n^2 = 4n\\lambda R",
          },
          {
            label: "Wavelength measurement",
            math: "\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4pR}",
          },
        ]}
        note="The centre is dark in reflected light (path diff = λ/2 at contact point)."
        symbols={[
          { sym: "t", meaning: "Thickness of air film", value: "m" },
          { sym: "r", meaning: "Radial distance from center", value: "m" },
          { sym: "R", meaning: "Radius of curvature of lens", value: "m" },
          { sym: "r_n", meaning: "Radius of nth ring", value: "m" },
          { sym: "n", meaning: "Ring number (order)", value: "integer" },
          { sym: "\\lambda", meaning: "Wavelength of light", value: "m" },
          { sym: "D_n", meaning: "Diameter of nth ring", value: "m" },
          { sym: "p", meaning: "Number of rings between measurements", value: "integer" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Key pattern:</strong> Dark ring radii go as{" "}
          <Latex math="\sqrt{n}" /> — they get <em>closer together</em> as you
          move outward. Remember{" "}
          <strong>
            <Latex math="D^2 = 4n\lambda R" />
          </strong>{" "}
          — &quot;4nλR for dark.&quot; The formula for measuring λ uses the{" "}
          <em>difference</em> of squares of diameters to eliminate the unknown
          contact-point offset.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            Full derivation of <Latex math="r_n = \sqrt{n\lambda R}" /> with ray
            diagram — high-priority (8+ marks).
          </li>
          <li>
            Why is the centre <strong>dark</strong> in reflected light?
          </li>
          <li>
            Numerical: &quot;Find λ from the diameters of the 5th and 15th dark
            rings.&quot;
          </li>
          <li>
            What happens when the gap is filled with liquid of μ &gt; 1? (Rings
            contract.)
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
