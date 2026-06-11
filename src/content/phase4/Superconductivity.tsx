import React from "react";
import Latex from "@/components/Latex";
import {
  FormulaBox,
  ConceptBox,
  ExamBox,
  MemoryBox,
  MostAskedBadge,
} from "@/components/ContentBoxes";

export default function Superconductivity() {
  return (
    <section id="superconductivity" className="topic-section">
      <h3>
        4.3 — Superconductivity{" "}
        <MostAskedBadge />
      </h3>

      <ConceptBox title="What is Superconductivity?" mostAsked>
        <p>
          Certain materials, when cooled below a <strong>critical temperature</strong>{" "}
          <Latex math="T_c" />, exhibit <strong>zero electrical resistance</strong> and{" "}
          <strong>expel magnetic fields</strong> from their interior. This
          phenomenon, discovered by Kamerlingh Onnes in 1911 (mercury at 4.2 K),
          is fundamentally different from simply &quot;very low resistance&quot; — the
          resistance is <em>exactly zero</em>.
        </p>
      </ConceptBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4 flex items-center gap-2">
        Meissner Effect <MostAskedBadge />
      </h4>

      <ConceptBox title="Perfect Diamagnetism" mostAsked>
        <p>
          The <strong>Meissner effect</strong> (1933): When a superconductor is
          cooled below <Latex math="T_c" /> in a magnetic field, it{" "}
          <strong>actively expels all magnetic flux</strong> from its interior:
        </p>
        <Latex math="\boxed{B_{\text{inside}} = 0}" display />
        <p className="mt-2">
          This is <strong>NOT</strong> simply a consequence of zero resistance.
          A perfect conductor (ρ = 0) would trap any existing flux — it
          wouldn&apos;t expel it. The Meissner effect shows that
          superconductivity is a <strong>thermodynamic phase transition</strong>,
          not just perfect conductivity.
        </p>
        <p className="mt-2">
          The superconductor generates <strong>persistent surface
          currents</strong> that create an opposing field, perfectly cancelling
          the external field inside. This makes a superconductor a{" "}
          <strong>perfect diamagnet</strong> (<Latex math="\chi = -1" />).
        </p>
      </ConceptBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4">
        Type I vs Type II Superconductors
      </h4>

      <ConceptBox title="Two Types of Superconductors">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <div className="glass rounded-xl p-5">
            <h5 className="font-semibold text-indigo-400 mb-2">Type I</h5>
            <ul className="list-disc list-inside space-y-1.5 text-zinc-400">
              <li>
                <strong>Abrupt transition:</strong> complete Meissner effect
                below a single critical field <Latex math="H_c" />.
              </li>
              <li>
                Above <Latex math="H_c" />, superconductivity is completely
                destroyed.
              </li>
              <li>
                Usually pure metals: Pb, Hg, Sn, Al.
              </li>
              <li>
                Low <Latex math="H_c" /> values → not useful for high-field
                applications.
              </li>
            </ul>
          </div>
          <div className="glass rounded-xl p-5">
            <h5 className="font-semibold text-emerald-400 mb-2">Type II</h5>
            <ul className="list-disc list-inside space-y-1.5 text-zinc-400">
              <li>
                <strong>Two critical fields:</strong>{" "}
                <Latex math="H_{c1}" /> and <Latex math="H_{c2}" />.
              </li>
              <li>
                Below <Latex math="H_{c1}" />: complete Meissner effect.
              </li>
              <li>
                Between <Latex math="H_{c1}" /> and <Latex math="H_{c2}" />:{" "}
                <strong>mixed/vortex state</strong> — magnetic flux penetrates
                through quantized flux tubes (vortices), but bulk remains
                superconducting.
              </li>
              <li>
                Above <Latex math="H_{c2}" />: normal state.
              </li>
              <li>
                Alloys: NbTi, Nb₃Sn, YBCO. Much higher <Latex math="H_{c2}" /> →
                used in MRI magnets, particle accelerators.
              </li>
            </ul>
          </div>
        </div>
      </ConceptBox>

      <h4 className="text-lg font-semibold text-zinc-200 mt-8 mb-4 flex items-center gap-2">
        BCS Theory <MostAskedBadge />
      </h4>

      <ConceptBox title="BCS Theory — How Superconductivity Works" mostAsked>
        <p>
          The <strong>BCS theory</strong> (Bardeen, Cooper, Schrieffer, 1957)
          explains superconductivity at the microscopic level:
        </p>
        <ol className="list-decimal list-inside space-y-3 mt-3">
          <li>
            <strong>Electron-phonon interaction:</strong> An electron moving
            through the lattice attracts nearby positive ions, creating a
            region of slightly higher positive charge density. A second
            electron is attracted to this region.
          </li>
          <li>
            <strong>Cooper pairs:</strong> Two electrons with opposite momenta
            and opposite spins form a bound pair (a &quot;Cooper pair&quot;)
            via this lattice-mediated attraction. The binding energy is tiny
            (~meV) but crucial.
          </li>
          <li>
            <strong>Condensation:</strong> Below <Latex math="T_c" />, all
            Cooper pairs condense into the <strong>same quantum state</strong>{" "}
            (a macroscopic quantum phenomenon). They form a coherent
            &quot;superfluid&quot; of charge carriers.
          </li>
          <li>
            <strong>Energy gap:</strong> A gap <Latex math="2\Delta" /> opens
            at the Fermi level. Scattering (resistance) requires breaking a
            Cooper pair, which costs energy <Latex math="2\Delta" />. At low
            temperatures, thermal energy <Latex math="k_BT \ll 2\Delta" />,
            so no pairs are broken → zero resistance.
          </li>
        </ol>
      </ConceptBox>

      <FormulaBox
        title="Superconductivity — Key Relations"
        formulas={[
          { label: "Meissner effect", math: "B_{\\text{inside}} = 0 \\text{ (below } T_c \\text{ and } H_c\\text{)}" },
          { label: "Critical field (T dependence)", math: "H_c(T) = H_c(0)\\left[1 - \\left(\\frac{T}{T_c}\\right)^2\\right]" },
          { label: "Magnetic susceptibility", math: "\\chi = -1 \\text{ (perfect diamagnet)}" },
          { label: "BCS energy gap (T → 0)", math: "2\\Delta(0) \\approx 3.52\\, k_B T_c" },
          { label: "London penetration depth", math: "\\lambda_L = \\sqrt{\\frac{m}{\\mu_0 n_s e^2}}" },
        ]}
        symbols={[
          { sym: "B_{\\text{inside}}", meaning: "Magnetic flux density inside", value: "T" },
          { sym: "T_c", meaning: "Critical temperature", value: "K" },
          { sym: "H_c", meaning: "Critical magnetic field", value: "A/m" },
          { sym: "H_c(0)", meaning: "Critical magnetic field at 0 K", value: "A/m" },
          { sym: "\\chi", meaning: "Magnetic susceptibility" },
          { sym: "\\Delta(0)", meaning: "Energy gap at 0 K", value: "eV" },
          { sym: "k_B", meaning: "Boltzmann constant", value: "1.38×10⁻²³ J/K" },
          { sym: "\\lambda_L", meaning: "London penetration depth", value: "m" },
          { sym: "m", meaning: "Mass of electron", value: "kg" },
          { sym: "\\mu_0", meaning: "Vacuum permeability", value: "4π×10⁻⁷ T·m/A" },
          { sym: "n_s", meaning: "Density of superconducting electrons", value: "m⁻³" },
          { sym: "e", meaning: "Elementary charge", value: "C" },
        ]}
      />

      <MemoryBox>
        <p>
          <strong>Cooper pair analogy:</strong> Two ice skaters (electrons)
          linked by a rope (lattice vibration). Individually they&apos;d
          crash into people (scatter off ions). But linked together, they
          glide through the crowd (lattice) without losing energy because
          breaking the pair requires more energy than the thermal jiggling
          can provide.
        </p>
        <p className="mt-2">
          <strong>Type I vs II mnemonic:</strong> Type I = &quot;<em>I</em>
          nstant death&quot; (abrupt transition at one H_c). Type II = &quot;<em>II</em>
          critical fields&quot; (two thresholds, with a mixed state in between).
        </p>
        <p className="mt-2">
          <strong>Meissner ≠ Perfect conductor:</strong> The key difference —
          a perfect conductor <em>traps</em> existing flux. A superconductor{" "}
          <em>expels</em> it. Meissner effect proves superconductivity is a
          new phase of matter, not just ρ = 0.
        </p>
        <p className="mt-2">
          <strong>BCS key chain:</strong> Electron → Lattice distortion →
          Second electron attracted → Cooper pair → Condensation → Energy
          gap → Zero resistance. Remember the chain!
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            <strong>🔥 Most asked:</strong> What is the Meissner effect? How
            does it distinguish a superconductor from a perfect conductor?
            (5–8 marks)
          </li>
          <li>
            <strong>🔥 Most asked:</strong> Explain the BCS theory of
            superconductivity. What are Cooper pairs? (8–10 marks)
          </li>
          <li>
            Compare Type I and Type II superconductors with examples. Draw
            the magnetisation curves. (5 marks)
          </li>
          <li>
            What is the significance of the energy gap in BCS theory?
          </li>
          <li>
            Numerical: &quot;If T_c = 7.2 K and H_c(0) = 0.065 T, find H_c
            at 4 K.&quot; Use the parabolic relation.
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
