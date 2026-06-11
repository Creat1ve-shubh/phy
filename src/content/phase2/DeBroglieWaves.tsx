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

export default function DeBroglieWaves() {
  return (
    <section id="de-broglie" className="topic-section">
      <h3>
        2.4 — de Broglie Hypothesis &amp; Matter Waves{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="The Revolutionary Idea" mostAsked>
        <p>
          In 1924, Louis de Broglie proposed a stunning symmetry: if light
          (traditionally a wave) can behave as particles (photons), then{" "}
          <strong>particles (electrons, protons, etc.) should also behave as waves</strong>.
          Every moving particle has an associated wavelength:
        </p>
        <Latex
          math="\boxed{\lambda = \frac{h}{p} = \frac{h}{mv}}"
          display
        />
        <p className="mt-2">
          This <strong>de Broglie wavelength</strong> is significant only for
          microscopic particles. For a 0.1 kg ball at 10 m/s,{" "}
          <Latex math="\lambda \sim 10^{-34}" /> m — utterly undetectable. But for
          an electron accelerated through 100 V,{" "}
          <Latex math="\lambda \sim 1" /> Å — comparable to atomic spacings!
        </p>
      </ConceptBox>

      <DerivationBox title="Derivation — de Broglie Wavelength">
        <ol>
          <li>
            <p className="mb-1">
              <strong>For a photon:</strong> Einstein showed <Latex math="E = pc" /> and
              Planck showed <Latex math="E = h\nu = hc/\lambda" />.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>Therefore:</strong> <Latex math="p = h/\lambda" /> for photons.
            </p>
          </li>
          <li>
            <p className="mb-1">
              <strong>de Broglie&apos;s extension:</strong> Apply this relation to
              ALL particles with momentum <Latex math="p = mv" />:
            </p>
            <Latex math="\lambda = \frac{h}{p} = \frac{h}{mv}" display />
          </li>
          <li>
            <p className="mb-1">
              <strong>For an electron accelerated through V volts:</strong>
            </p>
            <Latex math="KE = eV = \frac{p^2}{2m} \implies p = \sqrt{2meV}" display />
            <Latex
              math="\boxed{\lambda = \frac{h}{\sqrt{2meV}} = \frac{1.226}{\sqrt{V}} \text{ nm}}"
              display
            />
          </li>
        </ol>
      </DerivationBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4 flex items-center gap-2">
        Davisson-Germer Experiment <MostAskedBadge />
      </h4>

      <ConceptBox title="Experimental Proof of Matter Waves" mostAsked>
        <p>
          In 1927, Davisson and Germer accidentally proved de Broglie right.
          They fired electrons at a <strong>nickel crystal</strong> and found a
          strong peak in the scattered electron intensity at specific angles —
          exactly like <strong>Bragg diffraction of X-rays</strong>! This was
          irrefutable evidence that electrons have wave properties.
        </p>
        <ul className="list-disc list-inside space-y-1.5 mt-3">
          <li>
            Accelerating voltage: <Latex math="V = 54" /> V → predicts{" "}
            <Latex math="\lambda = 1.67" /> Å.
          </li>
          <li>
            Peak observed at <Latex math="\phi = 50°" /> from incident beam.
          </li>
          <li>
            Using Bragg&apos;s law <Latex math="d\sin\theta = n\lambda" /> with the
            known lattice spacing of Ni (d = 0.91 Å), the measured wavelength
            matched de Broglie&apos;s prediction perfectly.
          </li>
        </ul>
      </ConceptBox>

      <FormulaBox
        title="de Broglie & Davisson-Germer"
        mostAsked
        formulas={[
          { label: "de Broglie wavelength", math: "\\lambda = \\frac{h}{mv} = \\frac{h}{p}" },
          {
            label: "Electron (non-relativistic)",
            math: "\\lambda = \\frac{h}{\\sqrt{2meV}} = \\frac{1.226}{\\sqrt{V}} \\text{ nm}",
          },
          {
            label: "Bragg condition (Davisson-Germer)",
            math: "d\\sin\\phi = n\\lambda",
          },
          {
            label: "de Broglie frequency",
            math: "\\nu = \\frac{E}{h} = \\frac{mc^2}{h}",
          },
        ]}
        symbols={[
          { sym: "\\lambda", meaning: "de Broglie wavelength", value: "m" },
          { sym: "h", meaning: "Planck's constant", value: "6.626×10⁻³⁴ J·s" },
          { sym: "m", meaning: "Mass of the particle", value: "kg" },
          { sym: "v", meaning: "Velocity of the particle", value: "m/s" },
          { sym: "p", meaning: "Momentum", value: "kg·m/s" },
          { sym: "e", meaning: "Elementary charge", value: "1.602×10⁻¹⁹ C" },
          { sym: "V", meaning: "Accelerating potential", value: "V" },
          { sym: "d", meaning: "Interplanar spacing in crystal", value: "m" },
          { sym: "\\phi", meaning: "Diffraction angle", value: "rad or °" },
          { sym: "n", meaning: "Order of diffraction", value: "integer" },
          { sym: "\\nu", meaning: "de Broglie frequency", value: "Hz" },
          { sym: "E", meaning: "Total energy", value: "J" },
          { sym: "c", meaning: "Speed of light", value: "3×10⁸ m/s" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Mnemonic — &quot;h over mv&quot;:</strong> Wavelength = Planck&apos;s
          constant / momentum. Heavier or faster particles → shorter wavelength →
          harder to observe wave behaviour.
        </p>
        <p className="mt-2">
          <strong>Quick formula for electrons:</strong>{" "}
          <Latex math="\lambda = 1.226/\sqrt{V}" /> nm. Just remember the magic
          number <strong>1.226</strong> (or ≈ 12.26 Å for V in volts). For 100 V →
          1.226 Å, for 54 V → 1.67 Å (Davisson-Germer).
        </p>
        <p className="mt-2">
          <strong>Story hook (Davisson-Germer):</strong> They were studying
          electron scattering when their vacuum tube cracked. While repairing
          it, the nickel target recrystallised into large single crystals. When
          they resumed, they saw diffraction peaks — an accidental discovery
          that confirmed matter waves!
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> State de Broglie&apos;s hypothesis.
            Derive the expression for de Broglie wavelength of an electron
            accelerated through V volts. (5–7 marks)
          </li>
          <li>
            Describe the Davisson-Germer experiment and explain how it
            confirmed de Broglie&apos;s hypothesis. (8 marks)
          </li>
          <li>
            Numerical: Find λ for an electron with KE = 100 eV or accelerated
            through 54 V.
          </li>
          <li>
            Explain why de Broglie waves are not observable for macroscopic
            objects.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
