import React from "react";
import { MapPin, GraduationCap, Sparkles, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import TerminalWidget from "./TerminalWidget";

export default function Hero({ theme }) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Bio & Call to Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium ${theme.badgeStyle}`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>{profile.status}</span>
          </div>

          <div className="space-y-3">
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight ${theme.headingFont}`}>
              Hi, I’m{" "}
              <span className={theme.accentText}>{profile.name}</span>
            </h1>
            <p className="text-lg sm:text-xl font-semibold opacity-90">
              {profile.title}
            </p>
            <p className={`text-sm sm:text-base leading-relaxed max-w-2xl ${theme.mutedText}`}>
              {profile.bio}
            </p>
          </div>

          {/* Location & University Badges */}
          <div className={`flex flex-wrap items-center gap-4 text-xs sm:text-sm ${theme.mutedText}`}>
            <span className="flex items-center gap-1.5">
              <GraduationCap className={`w-4 h-4 ${theme.accentText}`} />
              {profile.degree} • {profile.university}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className={`w-4 h-4 ${theme.accentText}`} />
              {profile.location}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className={`px-5 py-3 rounded-xl text-sm flex items-center gap-2 ${theme.accentBg}`}
            >
              <span>Explore Featured Systems</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#research"
              className={`px-5 py-3 rounded-xl text-sm ${theme.secondaryBtn}`}
            >
              View LaTeX Research & FYP
            </a>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {profile.QuickStats.map((stat, i) => (
              <div key={i} className={`p-3.5 rounded-xl ${theme.cardBg}`}>
                <div className={`text-xs ${theme.mutedText}`}>{stat.label}</div>
                <div className={`text-sm sm:text-base font-bold mt-0.5 ${theme.accentText}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Linux CLI Terminal */}
        <div className="lg:col-span-5">
          <TerminalWidget />
        </div>
      </div>
    </section>
  );
}
