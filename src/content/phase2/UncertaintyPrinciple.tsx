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

export default function UncertaintyPrinciple() {
  return (
    <section id="uncertainty-principle" className="topic-section">
      <h3>
        2.6 — The Uncertainty Principle{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="Heisenberg's Uncertainty Principle" mostAsked>
        <p>
          Werner Heisenberg (1927) showed that it is{" "}
          <strong>fundamentally impossible</strong> to simultaneously know both
          the exact position and exact momentum of a particle. This is not a
          limitation of our instruments — it&apos;s a{" "}
          <strong>law of nature</strong> arising from the wave nature of matter:
        </p>
        <Latex
          math="\boxed{\Delta x \cdot \Delta p_x \geq \frac{\hbar}{2}}"
          display
        />
        <p className="mt-2">
          The more precisely you know where a particle is (<Latex math="\Delta x" />{" "}
          small), the less precisely you can know its momentum (<Latex math="\Delta p" />{" "}
          large), and vice versa. A similar relation holds for energy and time:
        </p>
        <Latex
          math="\boxed{\Delta E \cdot \Delta t \geq \frac{\hbar}{2}}"
          display
        />
      </ConceptBox>

      <DerivationBox title="Understanding from Wave Packets">
        <ol>
          <li>
            <p className="mb-1">
              <strong>Localised particle → wave packet:</strong> A wave packet
              is built from a range of wavenumbers <Latex math="\Delta k" /> and
              has spatial extent <Latex math="\Delta x" />. From Fourier analysis:
            </p>
            <Latex math="\Delta x \cdot \Delta k \geq \frac{1}{2}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>de Broglie relation:</strong>{" "}
              <Latex math="p = \hbar k" />, so{" "}
              <Latex math="\Delta p = \hbar \Delta k" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Substituting:</strong>
            </p>
            <Latex math="\Delta x \cdot \frac{\Delta p}{\hbar} \geq \frac{1}{2} \implies \boxed{\Delta x \cdot \Delta p \geq \frac{\hbar}{2}}" display />
          </li>
        </ol>
      </DerivationBox>

      <ConceptBox title="Applications of the Uncertainty Principle">
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Electron cannot exist inside nucleus:</strong> If confined
            to <Latex math="\Delta x \sim 10^{-14}" /> m (nuclear size),
            then <Latex math="\Delta p \geq \hbar/(2\Delta x)" />, giving
            KE ~ 100 MeV. But beta electrons have only ~1 MeV. Contradiction!
          </li>
          <li>
            <strong>Zero-point energy:</strong> A particle in a box cannot have
            zero energy because that would mean both position and momentum are
            precisely known.
          </li>
          <li>
            <strong>Natural line width:</strong> Excited states have finite
            lifetimes <Latex math="\Delta t" />, so their energy has inherent
            uncertainty <Latex math="\Delta E \geq \hbar/(2\Delta t)" />,
            leading to spectral line broadening.
          </li>
        </ul>
      </ConceptBox>

      <FormulaBox
        title="Uncertainty Relations"
        mostAsked
        formulas={[
          { label: "Position-momentum", math: "\\Delta x \\cdot \\Delta p_x \\geq \\frac{\\hbar}{2}" },
          { label: "Energy-time", math: "\\Delta E \\cdot \\Delta t \\geq \\frac{\\hbar}{2}" },
          { label: "Angular", math: "\\Delta L \\cdot \\Delta\\theta \\geq \\frac{\\hbar}{2}" },
        ]}
        note="ℏ = h/2π = 1.055 × 10⁻³⁴ J·s. Some texts use ℏ instead of ℏ/2 as the lower bound."
        symbols={[
          { sym: "\\Delta x", meaning: "Uncertainty in position", value: "m" },
          { sym: "\\Delta p_x", meaning: "Uncertainty in momentum", value: "kg·m/s" },
          { sym: "\\hbar", meaning: "Reduced Planck's constant (h/2π)", value: "1.055×10⁻³⁴ J·s" },
          { sym: "\\Delta E", meaning: "Uncertainty in energy", value: "J" },
          { sym: "\\Delta t", meaning: "Uncertainty in time (lifetime)", value: "s" },
          { sym: "\\Delta L", meaning: "Uncertainty in angular momentum", value: "J·s" },
          { sym: "\\Delta\\theta", meaning: "Uncertainty in angular position", value: "rad" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Analogy:</strong> Imagine photographing a speeding car. Short
          exposure → sharp photo (know position well) but the car appears frozen
          (can&apos;t tell its speed). Long exposure → blurry streak (can
          estimate speed from blur length) but position is vague. You can&apos;t
          have both sharp position AND clear speed in one photo.
        </p>
        <p className="mt-2">
          <strong>Mnemonic:</strong> &quot;Δx · Δp ≥ ℏ/2&quot; — &quot;uncertainty
          in x times uncertainty in p is at least h-bar over two.&quot; The ≥
          sign means this is a <em>minimum</em> uncertainty — you can never do
          better than this.
        </p>
        <p className="mt-2">
          <strong>Pattern recognition:</strong> Conjugate pairs (x, p) and
          (E, t) follow the same form. If you see any question asking &quot;can
          electrons exist in the nucleus&quot; or &quot;minimum energy&quot;,
          that&apos;s an uncertainty principle question.
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> State Heisenberg&apos;s uncertainty
            principle. Show that an electron cannot exist inside the nucleus.
            (5–8 marks)
          </li>
          <li>
            Derive the uncertainty relation from wave packet properties.
          </li>
          <li>
            Numerical: &quot;An electron is confined to 1 Å. Find the minimum
            uncertainty in velocity.&quot;
          </li>
          <li>
            Explain the energy-time uncertainty relation and its application
            to natural line width.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
