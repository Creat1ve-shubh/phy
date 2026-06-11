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

export default function XRaySpectrum() {
  return (
    <section id="xray-spectrum" className="topic-section">
      <h3>
        4.1 — X-Ray Spectrum, Moseley&apos;s Law &amp; Duane-Hunt{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="How X-Rays Are Produced" mostAsked>
        <p>
          X-rays are produced when high-energy electrons strike a metal target
          in an X-ray tube. The resulting spectrum has two components:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-2">
          <li>
            <strong>Continuous (Bremsstrahlung) spectrum:</strong> Electrons
            decelerate in the field of target nuclei, emitting photons of
            varying energies. The spectrum is continuous because different
            electrons lose different amounts of energy.
          </li>
          <li>
            <strong>Characteristic (line) spectrum:</strong> When an incident
            electron knocks out an inner-shell electron, outer-shell electrons
            fill the vacancy, emitting photons of{" "}
            <strong>specific energies</strong> characteristic of the target
            element (Kα, Kβ, Lα lines).
          </li>
        </ul>
      </ConceptBox>

      <ConceptBox title="Duane-Hunt Relation">
        <p>
          The <strong>minimum wavelength</strong> (maximum energy) of X-rays
          occurs when the electron converts <em>all</em> its kinetic energy
          into a single photon:
        </p>
        <Latex
          math="\boxed{\lambda_{\min} = \frac{hc}{eV}}"
          display
        />
        <p className="mt-2">
          where V is the accelerating voltage. This is the{" "}
          <strong>Duane-Hunt limit</strong> — the sharp cutoff on the short-wavelength
          side of the continuous spectrum. It provides direct evidence for
          energy quantization.
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Duane-Hunt Relation">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Electron kinetic energy:</strong> An electron accelerated
              through V volts gains energy <Latex math="KE = eV" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Maximum photon energy:</strong> In the most extreme case,
              the electron stops completely and all energy goes to one photon:
            </p>
            <Latex math="E_{\max} = h\nu_{\max} = \frac{hc}{\lambda_{\min}} = eV" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>Therefore:</strong>
            </p>
            <Latex math="\boxed{\lambda_{\min} = \frac{hc}{eV} = \frac{1.24 \times 10^{-6}}{V} \text{ m}}" display />
          </li>
        </ol>
      </DerivationBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4 flex items-center gap-2">
        Moseley&apos;s Law <MostAskedBadge />
      </h4>

      <ConceptBox title="Moseley's Law — X-Rays Reveal Atomic Number" mostAsked>
        <p>
          Henry Moseley (1913) measured the characteristic X-ray frequencies of
          many elements and discovered a remarkably simple relationship:
        </p>
        <Latex
          math="\boxed{\sqrt{\nu} = a(Z - b)}"
          display
        />
        <p className="mt-2">
          where <Latex math="Z" /> is the atomic number,{" "}
          <Latex math="a" /> and <Latex math="b" /> are constants (b ≈ 1 for
          K-series, b ≈ 7.4 for L-series). This means X-ray frequency depends on{" "}
          <strong>atomic number</strong>, not atomic weight — proving that Z
          (not mass) determines an element&apos;s identity. Moseley&apos;s law
          also confirmed the existence of missing elements (gaps in the
          periodic table).
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Moseley's Law (Simplified)">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Bohr-like model for inner electrons:</strong> For a Kα
              X-ray, an L-shell electron drops to the K-shell. The effective
              nuclear charge seen by the L-electron is approximately{" "}
              <Latex math="(Z - 1)" /> due to screening by the remaining
              K-shell electron.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Using Bohr&apos;s formula:</strong>
            </p>
            <Latex
              math="E_n = -13.6 \cdot \frac{(Z-b)^2}{n^2} \text{ eV}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Kα transition (n = 2 → n = 1):</strong>
            </p>
            <Latex
              math="h\nu = 13.6(Z-1)^2\left(\frac{1}{1^2} - \frac{1}{2^2}\right) = 13.6 \times \frac{3}{4}(Z-1)^2"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Therefore:</strong>{" "}
              <Latex math="\sqrt{\nu} \propto (Z - 1)" /> with{" "}
              <Latex math="b = 1" /> for K-series.
            </p>
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="X-Ray Spectrum — Key Formulas"
        mostAsked
        formulas={[
          { label: "Duane-Hunt limit", math: "\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{1.24 \\times 10^{-6}}{V} \\text{ m}" },
          { label: "Moseley's law", math: "\\sqrt{\\nu} = a(Z - b)" },
          { label: "Kα energy", math: "E_{K\\alpha} = 13.6 \\times \\frac{3}{4}(Z-1)^2 \\text{ eV}" },
          { label: "Kβ energy", math: "E_{K\\beta} = 13.6 \\times \\frac{8}{9}(Z-1)^2 \\text{ eV}" },
        ]}
        symbols={[
          { sym: "\\lambda_{\\min}", meaning: "Minimum X-ray wavelength", value: "m" },
          { sym: "h", meaning: "Planck's constant", value: "6.626×10⁻³⁴ J·s" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
          { sym: "e", meaning: "Elementary charge", value: "1.602×10⁻¹⁹ C" },
          { sym: "V", meaning: "Accelerating voltage", value: "V" },
          { sym: "\\nu", meaning: "Frequency of characteristic X-ray", value: "Hz" },
          { sym: "a", meaning: "Proportionality constant in Moseley's law" },
          { sym: "Z", meaning: "Atomic number of the target element" },
          { sym: "b", meaning: "Screening constant", value: "≈1 for K-series, ≈7.4 for L-series" },
          { sym: "E_{K\\alpha}", meaning: "Energy of Kα X-ray photon", value: "eV" },
          { sym: "E_{K\\beta}", meaning: "Energy of Kβ X-ray photon", value: "eV" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Duane-Hunt:</strong> &quot;hc over eV&quot; — the maximum
          photon energy equals the electron&apos;s KE. It&apos;s just
          photoelectric effect in reverse: instead of photon → electron energy,
          it&apos;s electron energy → photon.
        </p>
        <p className="mt-2">
          <strong>Moseley&apos;s law:</strong> &quot;Square root of frequency
          vs Z is a straight line.&quot; The screening constant b ≈ 1 for
          K-series (one electron shields the nucleus) and b ≈ 7.4 for L-series
          (more inner electrons shield).
        </p>
        <p className="mt-2">
          <strong>Continuous vs Characteristic:</strong> Continuous = braking
          radiation (smooth curve with a sharp cutoff at λ_min). Characteristic
          = sharp peaks superimposed on the continuous background.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> Explain continuous and characteristic
            X-ray spectra. Derive the Duane-Hunt relation. (8 marks)
          </li>
          <li>
            <strong>🔥 Most asked:</strong> State and derive Moseley&apos;s law.
            What is its significance? (8 marks)
          </li>
          <li>
            Numerical: &quot;Find λ_min for an X-ray tube operating at 40 kV.&quot;
            → λ = 1.24×10⁻⁶/40000 = 0.031 nm.
          </li>
          <li>
            Why do different elements produce different characteristic
            spectra? Explain using energy level transitions.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
