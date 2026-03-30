"use client";

import { useState } from "react";

export default function SleepRecoveryPage() {
  const [form, setForm] = useState({
    trainingLoad: "",
    sleepHours: "",
    sleepQuality: "fair",
    wakeTime: "",
    bedTime: "",
    recoveryGoals: "",
    age: "",
    sport: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(120, 70%, 45%)" }}>
            Sleep & Recovery Optimizer for Athletes
          </h1>
          <p className="text-gray-400 text-lg">
            Build a science-backed sleep optimization and athletic recovery protocol tailored to your training.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Age</label>
              <input
                type="number"
                name="age"
                min="16"
                max="70"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                placeholder="e.g. 28"
                value={form.age}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Primary Sport</label>
              <input
                type="text"
                name="sport"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                placeholder="e.g. Triathlon, powerlifting..."
                value={form.sport}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Weekly Training Load</label>
            <textarea
              required
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
              rows={2}
              placeholder="e.g. 6 days/week, 10-12 hours total, heavy lifts Tue/Thu, long ride Sun..."
              value={form.trainingLoad}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Avg Sleep Duration</label>
              <input
                type="text"
                name="sleepHours"
                required
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                placeholder="e.g. 6.5 hours"
                value={form.sleepHours}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Current Wake Time</label>
              <input
                type="text"
                name="wakeTime"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                placeholder="e.g. 6:30 AM"
                value={form.wakeTime}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Current Bedtime</label>
              <input
                type="text"
                name="bedTime"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                placeholder="e.g. 11:00 PM"
                value={form.bedTime}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Sleep Quality</label>
            <select
              name="sleepQuality"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
              value={form.sleepQuality}
              onChange={handleChange}
            >
              <option value="poor">Poor (frequent wake-ups, unrefreshed)</option>
              <option value="fair">Fair (some wake-ups, mildly refreshed)</option>
              <option value="good">Good (mostly solid, reasonably refreshed)</option>
              <option value="excellent">Excellent (deep, fully refreshed)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Recovery Goals</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
              rows={2}
              placeholder="e.g. Reduce morning soreness, improve race recovery, get deeper sleep..."
              value={form.recoveryGoals}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(120, 70%, 45%)" }}
          >
            {loading ? "Optimizing Protocol..." : "Generate Sleep & Recovery Protocol"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Your Sleep Optimization Protocol</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          This tool provides general wellness guidance. Consult a sleep specialist or physician for persistent sleep disorders.
        </p>
      </div>
    </div>
  );
}
