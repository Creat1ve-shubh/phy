import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function MultiSlitGratings() {
  return (
    <section id="multi-slit-gratings" className="topic-section">
      <h3>1.8 — Multiple Slits &amp; Diffraction Gratings</h3>

      <ConceptBox title="From Double Slit to N Slits">
        <p>
          A <strong>diffraction grating</strong> is essentially{" "}
          <Latex math="N" /> parallel slits, each of width <Latex math="a" />,
          separated by distance <Latex math="d" /> (the grating element: slit
          width + opaque gap). As <Latex math="N" /> increases, the interference
          maxima become <strong>extremely sharp</strong> and bright — like going
          from a blurry tuning fork (2 slits) to a laser-sharp spectral line
          (thousands of slits).
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — N-Slit Intensity">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Each slit</strong> contributes amplitude{" "}
              <Latex math="E_0(\sin\alpha/\alpha)" /> (single-slit diffraction).
              Between adjacent slits the phase difference is{" "}
              <Latex math="\delta = \frac{2\pi d \sin\theta}{\lambda}" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Sum N phasors:</strong> The resultant is a geometric series
              of <Latex math="N" /> phasors with successive phase{" "}
              <Latex math="\delta" />:
            </p>
            <Latex
              math="E_R = E_0\frac{\sin\alpha}{\alpha} \cdot \frac{\sin(N\delta/2)}{\sin(\delta/2)}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Intensity:</strong>
            </p>
            <Latex
              math="\boxed{I = I_0\left(\frac{\sin\alpha}{\alpha}\right)^2 \left(\frac{\sin(N\beta)}{\sin\beta}\right)^2}"
              display
            />
            <p className="text-xs text-zinc-500 mt-1">
              where <Latex math="\beta = \delta/2 = \frac{\pi d \sin\theta}{\lambda}" />.
            </p>
          </li>
        </ol>
      </DerivationBox>

      <ConceptBox title="Principal Maxima, Secondary Maxima & Minima">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Principal maxima:</strong> when{" "}
            <Latex math="\beta = m\pi" /> i.e.{" "}
            <Latex math="d\sin\theta = m\lambda" /> (same as double-slit). The
            peak intensity is <Latex math="N^2 I_0" />.
          </li>
          <li>
            <strong>Secondary maxima:</strong> <Latex math="(N-2)" /> small peaks
            between each pair of principal maxima.
          </li>
          <li>
            <strong>Minima:</strong> <Latex math="(N-1)" /> minima between
            principal maxima, when{" "}
            <Latex math="N\beta = p\pi" /> where{" "}
            <Latex math="p \neq 0, N, 2N, \ldots" />
          </li>
        </ul>
      </ConceptBox>

      <h4 className="text-base font-semibold text-zinc-200 mt-8 mb-3">
        Dispersion &amp; Resolving Power
      </h4>

      <FormulaBox
        title="Grating: Dispersion & Resolution"
        formulas={[
          {
            label: "Grating equation",
            math: "d\\sin\\theta = m\\lambda",
          },
          {
            label: "Angular dispersion",
            math: "\\frac{d\\theta}{d\\lambda} = \\frac{m}{d\\cos\\theta}",
          },
          {
            label: "Resolving power",
            math: "R = \\frac{\\lambda}{\\Delta\\lambda_{\\min}} = mN",
          },
          {
            label: "Linear dispersion",
            math: "\\frac{dy}{d\\lambda} = \\frac{mf}{d\\cos\\theta}",
          },
        ]}
        note="m = order number, N = total number of slits, f = focal length of focusing lens."
        symbols={[
          { sym: "d", meaning: "Grating element (slit spacing)", value: "m" },
          { sym: "\\theta", meaning: "Angle of diffraction", value: "rad" },
          { sym: "m", meaning: "Order of spectrum", value: "integer" },
          { sym: "\\lambda", meaning: "Wavelength", value: "m" },
          { sym: "\\frac{d\\theta}{d\\lambda}", meaning: "Angular dispersion", value: "rad/m" },
          { sym: "R", meaning: "Resolving power" },
          { sym: "\\Delta\\lambda_{\\min}", meaning: "Minimum resolvable wavelength difference", value: "m" },
          { sym: "N", meaning: "Total number of illuminated slits" },
          { sym: "\\frac{dy}{d\\lambda}", meaning: "Linear dispersion", value: "m/m" },
          { sym: "f", meaning: "Focal length of lens", value: "m" },
        ]}
      />

      <ConceptBox title="Resolving Power = mN">
        <p>
          The <strong>resolving power</strong> of a grating tells you how well it
          can separate two closely-spaced wavelengths. <Latex math="R = mN" />{" "}
          means: higher order (<Latex math="m" />) and more slits (
          <Latex math="N" />) → better resolution. A grating with 5000 slits in
          the 2nd order can resolve{" "}
          <Latex math="\Delta\lambda = \lambda/10000" />.
        </p>
      </ConceptBox>

      <MemoryBox>
        <p>
          <strong>For the grating equation</strong> <Latex math="d\sin\theta = m\lambda" />:
          it&apos;s just the constructive condition for adjacent slits.{" "}
          <strong>Resolving power = mN</strong> — simple and elegant. Dispersion
          = how much the angle spreads per unit wavelength. Resolution = the
          smallest wavelength difference you can distinguish.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            Derive N-slit intensity formula — <strong>important</strong> (8 marks).
          </li>
          <li>
            Prove resolving power <Latex math="R = mN" /> using the Rayleigh criterion.
          </li>
          <li>
            Numerical: &quot;A grating with 6000 lines/cm. Find angular position of
            2nd order for λ = 500 nm.&quot;
          </li>
          <li>
            Compare dispersion in 1st vs 2nd order.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
