"use client";

import { useState } from "react";
import type { FC, SVGProps } from "react";
import Link from "next/link";

const CodeIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="16,18 22,12 16,6"></polyline>
    <polyline points="8,6 2,12 8,18"></polyline>
  </svg>
);
const UserIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);
const UsersIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);
const BrainIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path>
  </svg>
);
const TrendingUpIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="23,6 13.5,15.5 8.5,10.5 1,18"></polyline>
    <polyline points="17,6 23,6 23,12"></polyline>
  </svg>
);
const SparklesIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
    <path d="M5 3v4"></path>
    <path d="M19 17v4"></path>
    <path d="M3 5h4"></path>
    <path d="M17 19h4"></path>
  </svg>
);

export default function HomePage() {
  const GlassCard = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-gray-800/30 backdrop-blur-md border border-gray-700 rounded-2xl ${className}`}>
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/50 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <CodeIcon className="w-8 h-8 text-green-400" />
              <span className="text-xl font-bold text-white">LeetCode Helper</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-green-400 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-green-400 transition-colors">How it Works</a>
              <Link href="/profile" className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold transition-colors">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-green-900/50 text-green-400 px-4 py-2 rounded-full border border-green-400/30 mb-6">
              <SparklesIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Unlock Your Potential</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Master Your
              <span className="bg-gradient-to-r from-green-400 to-teal-300 bg-clip-text text-transparent"> Coding Journey</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Analyze your LeetCode progress, compare with peers, and get ML-powered suggestions to conquer your next coding interview.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link href="/profile" className="group bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-green-500/20">
              <span className="flex items-center justify-center gap-2">
                Start Analyzing
                <TrendingUpIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <button className="border border-gray-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800/50 hover:border-gray-600 transition-colors">
              Watch Demo
            </button>
          </div>

          {/* Hero Visual */}
          {/* <GlassCard className="p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">847</div>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Problems Solved</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-teal-400 mb-2">92%</div>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Accuracy Rate</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400 mb-2">Top 5%</div>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Global Rank</p>
              </div>
            </div>
          </GlassCard> */}
        </div>
      </section>

      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Powerful Features, Simplified</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to analyze, improve, and excel at competitive programming.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <GlassCard className="p-8 text-center group transition-all duration-300 hover:border-green-400/50 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <UserIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">In-Depth Profile Analysis</h3>
              <p className="text-gray-400">
                Get deep insights into your performance with detailed statistics, submission heatmaps, and progress tracking.
              </p>
            </GlassCard>
            <GlassCard className="p-8 text-center group transition-all duration-300 hover:border-green-400/50 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BrainIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">ML-Powered Suggestions</h3>
              <p className="text-gray-400">
                Receive personalized problem recommendations based on your solving patterns using machine learning.
              </p>
            </GlassCard>
            <GlassCard className="p-8 text-center group transition-all duration-300 hover:border-green-400/50 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <UsersIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Peer-to-Peer Comparison</h3>
              <p className="text-gray-400">
                Compare your progress with friends or other developers to identify strengths and areas for improvement.
              </p>
            </GlassCard>
            
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Get Started in Seconds</h2>
            <p className="text-xl text-gray-400">Simple steps to supercharge your coding journey.</p>
          </div>

          <div className="relative">
            {/* Dashed line connector for desktop */}
            <div className="hidden md:block absolute top-10 left-0 w-full h-1 border-t-2 border-dashed border-gray-700"></div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="w-20 h-20 bg-gray-800 border-2 border-gray-700 ring-4 ring-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-green-400">1</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Enter Username</h3>
                <p className="text-gray-400">
                  Simply enter your LeetCode username to start analyzing your profile and performance metrics.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gray-800 border-2 border-gray-700 ring-4 ring-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-teal-400">2</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Visualize Your Data</h3>
                <p className="text-gray-400">
                  Receive detailed insights about your solving patterns, strengths, and areas for improvement.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-gray-800 border-2 border-gray-700 ring-4 ring-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-cyan-400">3</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Accelerate Growth</h3>
                <p className="text-gray-400">
                  Use ML-powered suggestions to practice targeted problems and level up your coding skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-6 md:mb-0">
              <CodeIcon className="w-8 h-8 text-green-400" />
              <span className="text-xl font-bold text-white">LeetCode Helper</span>
            </div>
            <div className="flex items-center gap-6">
              {/* <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms</a> */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-500">
              © 2025 LeetCode Helper. Built with ❤️ for the coding community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}