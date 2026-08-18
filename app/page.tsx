import React from 'react';
import { ArrowRight, ShieldCheck, Zap, GitPullRequest, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* 1. HERO SECTION */}
      <header className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-6">
          <Zap className="w-3.5 h-3.5" /> DevPulse 1.0 Live
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
          Engineering updates, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            without the status meetings.
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-8">
          DevPulse connects to your GitHub and Jira, generating asynchronous daily team digests so you spend less time reporting and more time shipping.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="#demo" className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2">
            Try Live Demo <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* 2. REAL PRODUCT SHOWCASE */}
      <section id="demo" className="max-w-5xl mx-auto px-6 py-12">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs text-slate-500 font-mono ml-2">devpulse-digest-today.json</span>
            </div>
            <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">Live Mock Output</span>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition-all">
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                <GitPullRequest className="w-4 h-4 text-indigo-400" /> Pull Requests
              </div>
              <p className="text-2xl font-bold text-white">14 Merged</p>
              <span className="text-xs text-emerald-400">+12% from yesterday</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition-all">
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                <Activity className="w-4 h-4 text-cyan-400" /> Active Blockers
              </div>
              <p className="text-2xl font-bold text-white">2 Flagged</p>
              <span className="text-xs text-slate-500">Requires lead review</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition-all">
              <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> CI/CD Health
              </div>
              <p className="text-2xl font-bold text-white">99.4%</p>
              <span className="text-xs text-emerald-400">All pipelines passing</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HONEST VALUE PROPOSITION */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Why build this?</h2>
        <p className="text-slate-400 leading-relaxed">
          We built DevPulse because status syncs waste engineer-hours. We don't have 10,000 enterprise customers or fake Fortune 500 badges to show you — just an open-source core that gets out of your way and lets you code.
        </p>
      </section>
    </div>
  );
}