"use client";

import React, { useState, useEffect } from "react";
import { Menu, Sparkles } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import {
  InterferenceCoherence,
  YoungsDoubleSlit,
  ThinFilmInterference,
  NewtonsRings,
  SingleSlitDiffraction,
  CircularAperture,
  DoubleSlitCombined,
  MultiSlitGratings,
  Polarization,
  OpticsCheckpoint,
} from "@/content/phase1";
import {
  BlackbodyRadiation,
  PhotoelectricEffect,
  ComptonEffect,
  DeBroglieWaves,
  WavePacket,
  UncertaintyPrinciple,
  QuantumPhysicsCheckpoint,
} from "@/content/phase2";
import {
  WaveFunction,
  SchrodingerEquation,
  ParticleInBox,
  FiniteWell,
  QuantumTunneling,
  QuantumComputing,
  QMCheckpoint,
} from "@/content/phase3";
import {
  XRaySpectrum,
  LaserPhysics,
  Superconductivity,
  AtomicCheckpoint,
} from "@/content/phase4";

/* ── Phase Hero Section Component ── */
function PhaseHero({
  number,
  title,
  description,
  tags,
  gradient,
  badgeClass,
  accentGlow,
}: {
  number: number;
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  badgeClass: string;
  accentGlow: string;
}) {
  return (
    <div className="phase-divider">
      <div
        className={`relative overflow-hidden rounded-2xl ${gradient} p-6 sm:p-8 md:p-12`}
      >
        <div
          className={`absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 ${accentGlow} rounded-full blur-3xl`}
        />
        <div className="relative">
          <span className={`phase-badge ${badgeClass} mb-4 inline-flex`}>
            Phase {number}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-3">
            {title}
          </h2>
          <p className="text-zinc-400 mt-3 max-w-xl leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-xs text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Intersection observer for active section tracking
  useEffect(() => {
    const sections = document.querySelectorAll(".topic-section");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 lg:ml-[280px]">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 glass-strong">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-lg hover:bg-zinc-800 text-zinc-400 shrink-0"
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>
            <div className="hidden lg:block" />
            <div className="flex items-center gap-2 text-xs text-zinc-500 ml-auto">
              <Sparkles size={12} className="text-indigo-400 shrink-0" />
              <span className="truncate">University Physics Exam Handbook</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-24">
          {/* ═══════════════════════ PHASE 1: OPTICS ═══════════════════════ */}
          <div className="pt-8 sm:pt-12 pb-8 hero-section">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-emerald-500/10 border border-indigo-500/20 p-6 sm:p-8 md:p-12">
              <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-3xl" />
              <div className="relative">
                <span className="phase-badge phase-1 mb-4 inline-flex">
                  Phase 1
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-3">
                  Optics
                </h1>
                <p className="text-zinc-400 mt-3 max-w-xl leading-relaxed">
                  Interference, diffraction, and polarization — the wave nature
                  of light in its full glory. Master these topics to build a
                  strong foundation for quantum physics.
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {[
                    "Interference",
                    "Diffraction",
                    "Gratings",
                    "Polarization",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-zinc-800/60 border border-zinc-700/50 text-xs text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-16">
            <InterferenceCoherence />
            <YoungsDoubleSlit />
            <ThinFilmInterference />
            <NewtonsRings />
            <SingleSlitDiffraction />
            <CircularAperture />
            <DoubleSlitCombined />
            <MultiSlitGratings />
            <Polarization />
            <OpticsCheckpoint />
          </div>

          {/* ═══════════════════════ PHASE 2: QUANTUM PHYSICS ═══════════════════════ */}
          <PhaseHero
            number={2}
            title="Quantum Physics"
            description="Blackbody radiation, photoelectric effect, Compton scattering, de Broglie waves, and the uncertainty principle — where classical physics meets its limits and the quantum world begins."
            tags={["Blackbody", "Photoelectric", "Compton", "de Broglie", "Uncertainty"]}
            gradient="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-cyan-500/10 border border-emerald-500/20"
            badgeClass="phase-2"
            accentGlow="bg-gradient-to-bl from-emerald-500/10 to-transparent"
          />

          <div className="space-y-16">
            <BlackbodyRadiation />
            <PhotoelectricEffect />
            <ComptonEffect />
            <DeBroglieWaves />
            <WavePacket />
            <UncertaintyPrinciple />
            <QuantumPhysicsCheckpoint />
          </div>

          {/* ═══════════════════════ PHASE 3: QUANTUM MECHANICS ═══════════════════════ */}
          <PhaseHero
            number={3}
            title="Quantum Mechanics"
            description="Wave functions, the Schrödinger equation, quantized energy levels, tunneling — the mathematical framework that governs the subatomic world."
            tags={["Wave Function", "Schrödinger", "Particle in Box", "Tunneling", "Quantum Computing"]}
            gradient="bg-gradient-to-br from-yellow-500/10 via-amber-500/5 to-orange-500/10 border border-yellow-500/20"
            badgeClass="phase-3"
            accentGlow="bg-gradient-to-bl from-yellow-500/10 to-transparent"
          />

          <div className="space-y-16">
            <WaveFunction />
            <SchrodingerEquation />
            <ParticleInBox />
            <FiniteWell />
            <QuantumTunneling />
            <QuantumComputing />
            <QMCheckpoint />
          </div>

          {/* ═══════════════════════ PHASE 4: ATOMIC & SUPERCONDUCTIVITY ═══════════════════════ */}
          <PhaseHero
            number={4}
            title="Atomic Physics & Superconductivity"
            description="X-ray spectra, lasers, and the remarkable phenomenon of superconductivity — where quantum mechanics meets engineering applications."
            tags={["X-Rays", "Moseley", "Laser", "Meissner Effect", "BCS Theory"]}
            gradient="bg-gradient-to-br from-red-500/10 via-rose-500/5 to-pink-500/10 border border-red-500/20"
            badgeClass="phase-4"
            accentGlow="bg-gradient-to-bl from-red-500/10 to-transparent"
          />

          <div className="space-y-16">
            <XRaySpectrum />
            <LaserPhysics />
            <Superconductivity />
            <AtomicCheckpoint />
          </div>
        </div>
      </main>
    </div>
  );
}
