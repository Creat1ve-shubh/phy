import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function CircularAperture() {
  return (
    <section id="circular-aperture" className="topic-section">
      <h3>1.6 — Diffraction at a Circular Aperture & Rayleigh&apos;s Criterion</h3>

      <ConceptBox title="Airy Pattern">
        <p>
          When light passes through a <strong>circular aperture</strong> of
          diameter <Latex math="D" />, the diffraction pattern is not parallel
          bands but a <strong>central bright disc</strong> (the Airy disc)
          surrounded by concentric bright and dark rings. The first dark ring
          (first minimum) occurs at:
        </p>
        <Latex
          math="\sin\theta_1 = 1.22\,\frac{\lambda}{D}"
          display
        />
        <p className="mt-2">
          The factor <strong>1.22</strong> comes from the first zero of the
          Bessel function <Latex math="J_1" /> that governs circular geometry
          (compared to <Latex math="\sin\alpha/\alpha" /> for a slit).
        </p>
      </ConceptBox>

      <h4 className="text-base font-semibold text-zinc-200 mt-8 mb-3">
        Rayleigh&apos;s Criterion for Optical Resolution
      </h4>

      <ConceptBox title="When Can You Tell Two Stars Apart?">
        <p>
          <strong>Rayleigh&apos;s criterion:</strong> Two point sources are{" "}
          <em>just resolved</em> when the <strong>central maximum</strong> of one
          Airy pattern falls on the <strong>first minimum</strong> of the other.
          This gives a minimum angular separation:
        </p>
        <Latex
          math="\boxed{\theta_R = 1.22\,\frac{\lambda}{D}}"
          display
        />
        <p className="mt-2">
          Smaller <Latex math="\theta_R" /> → better resolution. Larger aperture{" "}
          <Latex math="D" /> → better resolution. Shorter wavelength → better
          resolution. This is why telescopes need large mirrors and why electron
          microscopes (shorter λ) outperform optical ones.
        </p>
      </ConceptBox>

      <FormulaBox
        title="Circular Aperture & Resolution"
        formulas={[
          {
            label: "First minimum (Airy disc)",
            math: "\\sin\\theta_1 = 1.22\\,\\frac{\\lambda}{D}",
          },
          {
            label: "Rayleigh criterion",
            math: "\\theta_R = 1.22\\,\\frac{\\lambda}{D}",
          },
          {
            label: "Limit of resolution",
            math: "\\Delta x_{\\min} = 1.22\\,\\frac{f\\lambda}{D}",
          },
        ]}
        note="f is the focal length of the lens; D is the aperture diameter."
        symbols={[
          { sym: "\\theta_1", meaning: "Angle of first minimum", value: "rad" },
          { sym: "\\lambda", meaning: "Wavelength of light", value: "m" },
          { sym: "D", meaning: "Diameter of aperture", value: "m" },
          { sym: "\\theta_R", meaning: "Rayleigh criterion angle", value: "rad" },
          { sym: "\\Delta x_{\\min}", meaning: "Minimum resolvable distance", value: "m" },
          { sym: "f", meaning: "Focal length of lens", value: "m" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>&quot;1.22 λ/D&quot;</strong> — this is the magic number for circular
          apertures. It&apos;s like the single-slit formula{" "}
          <Latex math="a\sin\theta = \lambda" /> but with the 1.22 factor for
          circular geometry. Rayleigh says: &quot;peak on first dark ring&quot; = just
          resolved.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            State and explain Rayleigh&apos;s criterion (2–3 marks, very common).
          </li>
          <li>
            Why the factor 1.22 instead of 1? (Circular vs rectangular geometry.)
          </li>
          <li>
            Numerical: &quot;Minimum separation resolvable by a telescope of aperture
            25 cm at λ = 550 nm.&quot;
          </li>
          <li>
            How does resolution change with wavelength? With aperture size?
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
