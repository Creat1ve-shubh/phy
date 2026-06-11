"use client";

import React from "react";
import {
  Waves,
  Atom,
  Box,
  Zap,
  ChevronDown,
  ChevronRight,
  X,
  GraduationCap,
} from "lucide-react";

export interface SidebarTopic {
  id: string;
  label: string;
}

export interface SidebarPhase {
  id: string;
  number: number;
  title: string;
  icon: React.ReactNode;
  colorClass: string;
  topics: SidebarTopic[];
}

export const phases: SidebarPhase[] = [
  {
    id: "phase-1",
    number: 1,
    title: "Optics",
    icon: <Waves size={16} />,
    colorClass: "phase-1",
    topics: [
      { id: "interference-coherence", label: "Interference & Coherence" },
      { id: "youngs-double-slit", label: "Young's Double Slit" },
      { id: "thin-film-interference", label: "Thin Film Interference" },
      { id: "newtons-rings", label: "Newton's Rings" },
      { id: "single-slit-diffraction", label: "Single-Slit Diffraction" },
      { id: "circular-aperture", label: "Circular Aperture & Rayleigh" },
      { id: "double-slit-combined", label: "Double-Slit Combined Intensity" },
      { id: "multi-slit-gratings", label: "Multi-Slit & Gratings" },
      { id: "polarization", label: "Polarization & Malus/Brewster" },
      { id: "optics-checkpoint", label: "✅ Study Checkpoint" },
    ],
  },
  {
    id: "phase-2",
    number: 2,
    title: "Quantum Physics",
    icon: <Atom size={16} />,
    colorClass: "phase-2",
    topics: [
      { id: "blackbody-radiation", label: "Blackbody & Planck's Law" },
      { id: "photoelectric-effect", label: "Photoelectric Effect" },
      { id: "compton-effect", label: "Compton Effect (Full Derivation)" },
      { id: "de-broglie", label: "de Broglie & Davisson-Germer" },
      { id: "wave-packet", label: "Wave Packet & Group Velocity" },
      { id: "uncertainty-principle", label: "Uncertainty Principle" },
      { id: "quantum-physics-checkpoint", label: "✅ Study Checkpoint" },
    ],
  },
  {
    id: "phase-3",
    number: 3,
    title: "Quantum Mechanics",
    icon: <Box size={16} />,
    colorClass: "phase-3",
    topics: [
      { id: "wave-function", label: "Wave Function & Interpretation" },
      { id: "schrodinger-equation", label: "Schrödinger Equation" },
      { id: "particle-in-box", label: "Particle in a Box" },
      { id: "finite-well", label: "Finite Potential Well" },
      { id: "quantum-tunneling", label: "Quantum Tunneling" },
      { id: "quantum-computing", label: "Quantum Computing Basics" },
      { id: "qm-checkpoint", label: "✅ Study Checkpoint" },
    ],
  },
  {
    id: "phase-4",
    number: 4,
    title: "Atomic Physics & Superconductivity",
    icon: <Zap size={16} />,
    colorClass: "phase-4",
    topics: [
      { id: "xray-spectrum", label: "X-ray Spectrum & Moseley" },
      { id: "laser-physics", label: "Laser Physics" },
      { id: "superconductivity", label: "Superconductivity & BCS" },
      { id: "atomic-checkpoint", label: "✅ Study Checkpoint" },
    ],
  },
];

interface SidebarProps {
  activeSection: string;
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  activeSection,
  mobileOpen,
  onClose,
}: SidebarProps) {
  const [expandedPhases, setExpandedPhases] = React.useState<Set<string>>(
    new Set(["phase-1"])
  );

  const toggle = (phaseId: string) => {
    setExpandedPhases((prev) => {
      const n = new Set(prev);
      n.has(phaseId) ? n.delete(phaseId) : n.add(phaseId);
      return n;
    });
  };

  return (
    <>
      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`sidebar ${mobileOpen ? "mobile-open" : ""} lg:translate-x-0`}
      >
        {/* Header */}
        <div className="p-5 border-b border-zinc-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <GraduationCap size={16} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold text-white tracking-tight">
                  Physics Handbook
                </h1>
                <p className="text-[0.65rem] text-zinc-500 font-medium">
                  Exam Study Guide
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded text-zinc-500 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {phases.map((phase) => {
            const isExpanded = expandedPhases.has(phase.id);
            return (
              <div key={phase.id}>
                <button
                  onClick={() => toggle(phase.id)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-zinc-800/50 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`phase-badge ${phase.colorClass} !p-1 !rounded-md`}
                    >
                      {phase.icon}
                    </span>
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                      {phase.title}
                    </span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown size={14} className="text-zinc-500" />
                  ) : (
                    <ChevronRight size={14} className="text-zinc-500" />
                  )}
                </button>

                {isExpanded && (
                  <div className="ml-3 mt-0.5 space-y-0.5 animate-fade-in">
                    {phase.topics.map((topic) => (
                      <a
                        key={topic.id}
                        href={`#${topic.id}`}
                        onClick={onClose}
                        className={`sidebar-link ${
                          activeSection === topic.id ? "active" : ""
                        }`}
                      >
                        {topic.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-zinc-800">
          <div className="text-[0.65rem] text-zinc-600 text-center">
            Built for exam success 🚀
          </div>
        </div>
      </aside>
    </>
  );
}
