"use client";
import StockCard from "./components/StockCard";
import FeatureCard from "./components/FeatureCard";
import ResultCard from "./components/ResultCard";
import SearchBar from "./components/SearchBar";
import Header from "./components/Header";
import { useState } from "react";

const VerdictBadge = ({ text }) => {
  const colors = {
    BUY: "bg-green-500",
    HOLD: "bg-yellow-500",
    PASS: "bg-red-500",
  };
  const verdict = Object.keys(colors).find((k) => text?.toUpperCase().includes(k));
  return verdict ? (
    <span className={`${colors[verdict]} text-white font-bold px-4 py-1 rounded-full text-sm`}>
      {verdict}
    </span>
  ) : null;
};

const MarkdownRenderer = ({ text }) => {
  if (!text) return null;
  const lines = text.split("\n");
  return (
    <div className="space-y-2">
      {lines.map((line, i) => {
        if (line.startsWith("## "))
          return <h2 key={i} className="text-lg font-bold text-white mt-6 mb-2 border-b border-gray-700 pb-1">{line.replace("## ", "")}</h2>;
        if (line.startsWith("**") && line.endsWith("**"))
          return <p key={i} className="font-semibold text-yellow-400">{line.replace(/\*\*/g, "")}</p>;
        if (line.startsWith("- ") || line.startsWith("• "))
          return <li key={i} className="text-gray-300 ml-4 list-disc">{line.replace(/^[-•] /, "")}</li>;
        if (line.trim() === "") return <br key={i} />;
        return <p key={i} className="text-gray-300 leading-relaxed">{line.replace(/\*\*/g, "")}</p>;
      })}
    </div>
  );
};

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [steps, setSteps] = useState([]);

  const EXAMPLE_COMPANIES = ["Apple", "Zomato", "Tesla", "Reliance Industries", "OpenAI"];

  const researchCompany = async (name) => {
    const target = name || company;
    if (!target.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    setSteps([]);

    const fakeSteps = [
      "🔍 Searching latest news...",
      "📊 Analyzing financial data...",
      "🏆 Evaluating competitive position...",
      "⚠️ Identifying key risks...",
      "🤖 Generating investment verdict...",
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < fakeSteps.length) setSteps((prev) => [...prev, fakeSteps[i++]]);
      else clearInterval(interval);
    }, 1800);

    try {
      const res = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: target }),
      });
      const data = await res.json();
      clearInterval(interval);
      setSteps(fakeSteps);
      if (data.success) setResult(data);
      else setError(data.error);
    } catch (e) {
      clearInterval(interval);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <Header />
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">

  
  <SearchBar
  company={company}
  setCompany={setCompany}
  loading={loading}
  researchCompany={researchCompany}
  exampleCompanies={EXAMPLE_COMPANIES}
/>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

  <FeatureCard
    icon="🤖"
    title="AI Powered"
    subtitle="Google Gemini 2.5"
  />

  <FeatureCard
    icon="⚡"
    title="Real-Time"
    subtitle="Live Company Research"
  />

  <FeatureCard
    icon="📰"
    title="Market News"
    subtitle="Latest News Search"
  />

  <FeatureCard
    icon="🎯"
    title="Recommendation"
    subtitle="BUY • HOLD • PASS"
  />

</div>


  

        {/* Loading Steps */}
        {loading && (
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h3 className="text-sm font-semibold text-gray-400 mb-4">Agent working...</h3>
            <div className="space-y-3">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-green-400 animate-fade-in">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  {step}
                </div>
              ))}
              {steps.length < 5 && (
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="w-2 h-2 bg-gray-600 rounded-full" />
                  <span className="animate-pulse">Processing...</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-950 border border-red-800 rounded-2xl p-6 text-red-300">
            ⚠️ {error}
          </div>
        )}


        {result && (
  <>
    <StockCard company={result.company} />

    <ResultCard
      result={result}
      VerdictBadge={VerdictBadge}
      MarkdownRenderer={MarkdownRenderer}
    />
  </>
)}


        
      </div>
    </main>
  );
}