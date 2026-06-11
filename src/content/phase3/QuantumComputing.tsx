import React from "react";
import Latex from "@/components/Latex";
import {
  ConceptBox,
  ExamBox,
  MemoryBox,
} from "@/components/ContentBoxes";

export default function QuantumComputing() {
  return (
    <section id="quantum-computing" className="topic-section">
      <h3>3.6 — Basic Concepts of Quantum Computing</h3>

      <ConceptBox title="From Classical Bits to Qubits">
        <p>
          A classical computer uses <strong>bits</strong> — each bit is either 0
          or 1. A quantum computer uses <strong>qubits</strong> (quantum bits)
          that can exist in a <strong>superposition</strong> of both states
          simultaneously:
        </p>
        <Latex
          math="|\psi\rangle = \alpha|0\rangle + \beta|1\rangle, \quad |\alpha|^2 + |\beta|^2 = 1"
          display
        />
        <p className="mt-2">
          When you <strong>measure</strong> a qubit, it &quot;collapses&quot; to
          either |0⟩ (with probability <Latex math="|\alpha|^2" />) or |1⟩
          (with probability <Latex math="|\beta|^2" />). Before measurement, it
          explores both possibilities at once.
        </p>
      </ConceptBox>

      <ConceptBox title="Key Quantum Computing Concepts">
        <div className="space-y-4 mt-2">
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Superposition</h5>
            <p className="text-zinc-400">
              A qubit exists in a linear combination of |0⟩ and |1⟩. With N
              qubits, you can represent <Latex math="2^N" /> states
              simultaneously. 50 qubits → <Latex math="2^{50} \approx 10^{15}" />{" "}
              states at once — more than any classical computer can track!
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Entanglement</h5>
            <p className="text-zinc-400">
              Two qubits can be <strong>entangled</strong>: measuring one
              instantly determines the state of the other, regardless of
              distance. This enables quantum correlations that have no
              classical analogue. Example: Bell state{" "}
              <Latex math="|\Psi^+\rangle = \frac{1}{\sqrt{2}}(|01\rangle + |10\rangle)" />.
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Quantum Gates</h5>
            <p className="text-zinc-400">
              Quantum operations are represented by <strong>unitary
              matrices</strong> acting on qubits. Common gates: Hadamard (H)
              creates superposition, CNOT entangles two qubits, Pauli-X is a
              &quot;NOT&quot; gate. Quantum circuits are built from sequences of
              these gates.
            </p>
          </div>
          <div className="glass rounded-xl p-4">
            <h5 className="font-semibold text-yellow-400 mb-1.5">Quantum Advantage</h5>
            <p className="text-zinc-400">
              Certain problems (factoring, searching, simulating quantum
              systems) can be solved exponentially faster on quantum computers.
              Shor&apos;s algorithm (factoring) and Grover&apos;s algorithm
              (searching) are landmark examples.
            </p>
          </div>
        </div>
      </ConceptBox>

      <MemoryBox>
        <p>
          <strong>Analogy:</strong> A classical bit is a coin lying heads or
          tails. A qubit is a coin <em>spinning in the air</em> — it&apos;s
          &quot;both&quot; until you catch it (measure it). Entanglement: two
          spinning coins linked so that when one lands heads, the other
          always lands tails.
        </p>
        <p className="mt-2">
          <strong>Key distinction:</strong> Quantum computing ≠ faster
          computing for everything. It&apos;s a fundamentally different
          <em> computational model</em> that excels at specific problem types
          (optimisation, simulation, cryptography).
        </p>
      </MemoryBox>

      <ExamBox>
        <ul className="list-disc list-inside space-y-1.5">
          <li>
            What is a qubit? How does it differ from a classical bit? (3 marks)
          </li>
          <li>
            Explain superposition and entanglement in the context of quantum
            computing. (5 marks)
          </li>
          <li>
            What is quantum advantage? Give one example of a quantum
            algorithm. (3 marks)
          </li>
          <li>
            <em>Note: This topic is qualitative — expect short-answer or
            descriptive questions, not derivations.</em>
          </li>
        </ul>
      </ExamBox>
    </section>
  );
}
