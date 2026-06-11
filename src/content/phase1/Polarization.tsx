import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  DerivationBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function Polarization() {
  return (
    <section id="polarization" className="topic-section">
      <h3>1.9 — Polarization of Light</h3>

      <ConceptBox title="What is Polarization?">
        <p>
          Light is a <strong>transverse electromagnetic wave</strong> — the
          electric field oscillates <em>perpendicular</em> to the direction of
          propagation. Unpolarized light has the E-field vibrating in{" "}
          <strong>all directions</strong> perpendicular to travel. When we
          restrict the vibration to a <strong>single plane</strong>, the light is{" "}
          <em>linearly polarized</em>. Polarization proves that light is a
          transverse wave (longitudinal waves cannot be polarized).
        </p>
      </ConceptBox>

      <h4 className="text-base font-semibold text-zinc-200 mt-6 mb-3">
        Polarizing Sheets &amp; Malus&apos;s Law
      </h4>

      <ConceptBox title="Malus's Law">
        <p>
          When polarized light passes through a polarizer (analyzer) whose
          transmission axis makes angle <Latex math="\theta" /> with the
          polarization direction, only the component along the axis passes
          through. The transmitted intensity:
        </p>
        <Latex math="\boxed{I = I_0 \cos^2\theta}" display />
        <p className="mt-2">
          At <Latex math="\theta = 0°" />: full transmission. At{" "}
          <Latex math="\theta = 90°" />: complete extinction (crossed polarizers).
          For <strong>unpolarized</strong> light through a single polarizer:{" "}
          <Latex math="I = I_0 / 2" /> (averaging cos² over all angles).
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Malus's Law">
        <ol>
          <li>
            <p className="mb-1">
              Incident polarized light with amplitude <Latex math="E_0" /> and
              polarization direction making angle <Latex math="\theta" /> with
              the analyzer axis.
            </p>
          </li>
          <li>
            <p className="mb-1">
              The component of <Latex math="E_0" /> along the transmission axis:
            </p>
            <Latex math="E_{\text{trans}} = E_0 \cos\theta" display />
          </li>
          <li>
            <p className="mb-1">
              Since <Latex math="I \propto E^2" />:
            </p>
            <Latex math="\boxed{I = I_0 \cos^2\theta}" display />
          </li>
        </ol>
      </DerivationBox>

      <h4 className="text-base font-semibold text-zinc-200 mt-8 mb-3">
        Polarization by Reflection — Brewster&apos;s Law
      </h4>

      <ConceptBox title="Brewster's Angle">
        <p>
          When unpolarized light strikes a transparent surface (like glass) at a
          specific angle called <strong>Brewster&apos;s angle</strong>{" "}
          <Latex math="\theta_B" />, the reflected light is{" "}
          <strong>completely polarized</strong> (E-field parallel to the
          surface). At this angle, the reflected and refracted rays are{" "}
          <strong>perpendicular</strong> to each other (
          <Latex math="\theta_B + \theta_r = 90°" />).
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — Brewster's Law">
        <ol>
          <li>
            <p className="mb-1">
              At Brewster&apos;s angle, reflected and refracted rays are
              perpendicular:
            </p>
            <Latex math="\theta_B + \theta_r = 90° \implies \theta_r = 90° - \theta_B" display />
          </li>
          <li>
            <p className="mb-1">
              Apply Snell&apos;s law: <Latex math="n_1 \sin\theta_B = n_2 \sin\theta_r" />
            </p>
            <Latex
              math="n_1 \sin\theta_B = n_2 \sin(90° - \theta_B) = n_2 \cos\theta_B"
              display
            />
          </li>
          <li>
            <p className="mb-1">Therefore:</p>
            <Latex math="\boxed{\tan\theta_B = \frac{n_2}{n_1} = \mu}" display />
          </li>
        </ol>
      </DerivationBox>

      <FormulaBox
        title="Polarization Formulas"
        formulas={[
          { label: "Malus's law", math: "I = I_0 \\cos^2\\theta" },
          {
            label: "Unpolarized through polarizer",
            math: "I = \\frac{I_0}{2}",
          },
          { label: "Brewster's law", math: "\\tan\\theta_B = \\mu = \\frac{n_2}{n_1}" },
          {
            label: "At Brewster angle",
            math: "\\theta_B + \\theta_r = 90°",
          },
        ]}
        symbols={[
          { sym: "I", meaning: "Transmitted intensity", value: "W/m²" },
          { sym: "I_0", meaning: "Initial intensity", value: "W/m²" },
          { sym: "\\theta", meaning: "Angle between polarization direction and transmission axis", value: "rad or °" },
          { sym: "\\theta_B", meaning: "Brewster's angle (polarizing angle)", value: "rad or °" },
          { sym: "\\mu", meaning: "Refractive index ratio (n₂/n₁)" },
          { sym: "n_1", meaning: "Refractive index of first medium" },
          { sym: "n_2", meaning: "Refractive index of second medium" },
          { sym: "\\theta_r", meaning: "Angle of refraction", value: "rad or °" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Malus:</strong> &quot;cos²θ for intensity&quot; — at 0° full pass, at
          90° total block. <strong>Brewster:</strong> &quot;tan θ<sub>B</sub> = μ&quot; —
          the tangent of the special angle equals the refractive index. At
          Brewster&apos;s angle, reflected + refracted = 90° (they&apos;re
          perpendicular). Visualise it: the refracted ray can&apos;t shake the
          reflected ray&apos;s polarization direction because they&apos;re at
          right angles.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1">
          <li>
            State and prove Malus&apos;s law — <strong>standard question</strong>{" "}
            (4–5 marks).
          </li>
          <li>
            Derive Brewster&apos;s law from Snell&apos;s law (5 marks).
          </li>
          <li>
            Numerical: &quot;Unpolarized light of intensity 32 W/m² passes through
            3 polarizers at 0°, 30°, 60°. Find final intensity.&quot; → Apply
            Malus&apos;s law sequentially.
          </li>
          <li>
            Find Brewster&apos;s angle for glass (μ = 1.5) → <Latex math="\theta_B = \tan^{-1}(1.5) \approx 56.3°" />.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
