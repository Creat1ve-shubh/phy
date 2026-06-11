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

export default function ComptonEffect() {
  return (
    <section id="compton-effect" className="topic-section">
      <h3>
        2.3 — Compton Effect{" "}
        <MostAskedBadge label="Full Derivation Required" />
      </h3>

      <ConceptBox title="The Compton Experiment" mostAsked>
        <p>
          When X-rays scatter off <strong>free (loosely bound) electrons</strong>,
          the scattered X-rays have a <strong>longer wavelength</strong> than the
          incident ones. This <strong>wavelength shift</strong> depends only on
          the scattering angle <Latex math="\phi" />, not on the material or
          incident wavelength. Classical wave theory cannot explain this — it
          predicts the scattered wave should have the <em>same</em> wavelength
          (Thomson scattering). Compton explained it by treating X-rays as{" "}
          <strong>photon particles</strong> colliding with electrons, just like
          billiard balls.
        </p>
      </ConceptBox>

      <DerivationBox title="Full Derivation — Compton Wavelength Shift" mostAsked>
        <ol>
          <li>
            <p className="mb-1">
              <strong>Setup:</strong> A photon of wavelength <Latex math="\lambda" />{" "}
              (energy <Latex math="E = h\nu = hc/\lambda" />, momentum{" "}
              <Latex math="p = h/\lambda" />) strikes a stationary free electron
              (rest mass <Latex math="m_e" />). After collision, the photon
              scatters at angle <Latex math="\phi" /> with wavelength{" "}
              <Latex math="\lambda'" />, and the electron recoils at angle{" "}
              <Latex math="\theta" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Conservation of energy</strong> (relativistic):
            </p>
            <Latex
              math="\frac{hc}{\lambda} + m_ec^2 = \frac{hc}{\lambda'} + \sqrt{(p_ec)^2 + (m_ec^2)^2}"
              display
            />
            <p className="text-xs text-zinc-500 mt-1">
              Photon energy + electron rest energy = scattered photon energy +
              total relativistic electron energy.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Conservation of momentum (x-component):</strong>
            </p>
            <Latex
              math="\frac{h}{\lambda} = \frac{h}{\lambda'}\cos\phi + p_e\cos\theta"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Conservation of momentum (y-component):</strong>
            </p>
            <Latex
              math="0 = \frac{h}{\lambda'}\sin\phi - p_e\sin\theta"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Eliminate electron variables:</strong> From the momentum
              equations, isolate <Latex math="p_e\cos\theta" /> and{" "}
              <Latex math="p_e\sin\theta" />, then square and add:
            </p>
            <Latex
              math="p_e^2 = \left(\frac{h}{\lambda}\right)^2 + \left(\frac{h}{\lambda'}\right)^2 - \frac{2h^2}{\lambda\lambda'}\cos\phi"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>From energy conservation:</strong> Rearrange to isolate
              the electron&apos;s total energy, then square:
            </p>
            <Latex
              math="\left(\frac{hc}{\lambda} - \frac{hc}{\lambda'} + m_ec^2\right)^2 = (p_ec)^2 + (m_ec^2)^2"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Expand and simplify:</strong> Expanding the LHS and using
              the <Latex math="p_e^2" /> expression from step 5:
            </p>
            <Latex
              math="\frac{h^2c^2}{\lambda^2} + \frac{h^2c^2}{\lambda'^2} - \frac{2h^2c^2}{\lambda\lambda'} + 2m_ec^2\left(\frac{hc}{\lambda} - \frac{hc}{\lambda'}\right) + m_e^2c^4"
              display
            />
            <Latex
              math="= h^2c^2\left(\frac{1}{\lambda^2} + \frac{1}{\lambda'^2} - \frac{2\cos\phi}{\lambda\lambda'}\right) + m_e^2c^4"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Cancel matching terms</strong> (<Latex math="h^2c^2/\lambda^2" />,{" "}
              <Latex math="h^2c^2/\lambda'^2" />, <Latex math="m_e^2c^4" />):
            </p>
            <Latex
              math="-\frac{2h^2c^2}{\lambda\lambda'} + 2m_ec^2 \cdot hc\left(\frac{1}{\lambda} - \frac{1}{\lambda'}\right) = -\frac{2h^2c^2\cos\phi}{\lambda\lambda'}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Simplify:</strong> Divide throughout by <Latex math="2hc^2" /> and
              rearrange:
            </p>
            <Latex
              math="\frac{h}{\lambda\lambda'}(1 - \cos\phi) = m_ec\left(\frac{1}{\lambda} - \frac{1}{\lambda'}\right) = m_ec\cdot\frac{\lambda' - \lambda}{\lambda\lambda'}"
              display
            />
          </li>
          <li>
            <p className="mb-1">
              <strong>Cancel <Latex math="\lambda\lambda'" /> and solve:</strong>
            </p>
            <Latex
              math="\boxed{\Delta\lambda = \lambda' - \lambda = \frac{h}{m_ec}(1 - \cos\phi)}"
              display
            />
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="Compton Effect — Key Formulas"
        mostAsked
        formulas={[
          {
            label: "Compton shift",
            math: "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_ec}(1 - \\cos\\phi)",
          },
          {
            label: "Compton wavelength",
            math: "\\lambda_C = \\frac{h}{m_ec} = 0.02426 \\text{ Å} = 2.426 \\times 10^{-12} \\text{ m}",
          },
          {
            label: "Photon energy",
            math: "E = h\\nu = \\frac{hc}{\\lambda}",
          },
          {
            label: "Photon momentum",
            math: "p = \\frac{h}{\\lambda} = \\frac{E}{c}",
          },
        ]}
        note="Maximum shift occurs at φ = 180° (back-scatter): Δλ_max = 2h/mₑc = 0.0485 Å"
        symbols={[
          { sym: "\\Delta\\lambda", meaning: "Compton wavelength shift", value: "m" },
          { sym: "\\lambda'", meaning: "Scattered photon wavelength", value: "m" },
          { sym: "\\lambda", meaning: "Incident photon wavelength", value: "m" },
          { sym: "h", meaning: "Planck's constant", value: "6.626×10⁻³⁴ J·s" },
          { sym: "m_e", meaning: "Electron rest mass", value: "9.11×10⁻³¹ kg" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
          { sym: "\\phi", meaning: "Photon scattering angle", value: "rad or °" },
          { sym: "\\lambda_C", meaning: "Compton wavelength of electron", value: "2.426×10⁻¹² m" },
          { sym: "E", meaning: "Photon energy", value: "J or eV" },
          { sym: "\\nu", meaning: "Photon frequency", value: "Hz" },
          { sym: "p", meaning: "Photon momentum", value: "kg·m/s" },
        ]}
      />

      <ConceptBox title="Special Cases of Scattering Angle">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>φ = 0° (forward):</strong> <Latex math="\Delta\lambda = 0" /> — no
            wavelength shift (photon passes straight through).
          </li>
          <li>
            <strong>φ = 90°:</strong> <Latex math="\Delta\lambda = h/m_ec = \lambda_C" /> —
            shift equals one Compton wavelength.
          </li>
          <li>
            <strong>φ = 180° (backscatter):</strong>{" "}
            <Latex math="\Delta\lambda = 2h/m_ec = 2\lambda_C" /> — maximum possible
            shift.
          </li>
        </ul>
      </ConceptBox>

      <MemoryBox>
        <p>
          <strong>The derivation as a story:</strong> Think of it as a cosmic
          billiards problem. A &quot;light ball&quot; (photon) hits a &quot;heavy
          ball&quot; (electron at rest). You write conservation of energy and
          momentum (2D), then do algebraic &quot;surgery&quot;: isolate the
          electron&apos;s momentum, square the momentum equations and add, square
          the energy equation, subtract to kill matching terms, and the beautiful
          result falls out.
        </p>
        <p className="mt-2">
          <strong>Mnemonic — &quot;Compton = h/mc(1 − cos)&quot;:</strong>{" "}
          Remember the Compton wavelength <Latex math="\lambda_C = h/(m_ec)" /> first.
          Then the shift is just <Latex math="\lambda_C(1 - \cos\phi)" />.
          At 0° → no shift, at 90° → one <Latex math="\lambda_C" />, at 180° → two <Latex math="\lambda_C" />.
        </p>
        <p className="mt-2">
          <strong>Key trick for the derivation:</strong> You always eliminate
          the electron&apos;s angle <Latex math="\theta" /> first (using sin²+cos²=1),
          then eliminate <Latex math="p_e" /> using the energy equation.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥🔥 Top exam question:</strong> Derive the Compton
            wavelength shift formula from first principles (conservation of
            energy and momentum). This is a <strong>guaranteed 10–15 mark</strong>{" "}
            question. Memorise every step.
          </li>
          <li>
            Explain the physical significance of the Compton wavelength and
            why Compton scattering confirms the particle nature of light.
          </li>
          <li>
            Numerical: &quot;X-rays of λ = 1 Å are scattered at 90°. Find the
            wavelength of scattered X-rays and the recoil KE of the electron.&quot;
          </li>
          <li>
            Why is Compton scattering not observable with visible light?
            (The shift is negligible compared to optical wavelengths.)
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
