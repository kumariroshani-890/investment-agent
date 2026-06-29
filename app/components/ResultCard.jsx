
export default function ResultCard({
  result,
  VerdictBadge,
  MarkdownRenderer,
}) {
  return (
    <div className="space-y-4">
      {/* Verdict Card */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">
            Analysis complete for
          </p>

          <h2 className="text-2xl font-bold text-white">
            {result.company}
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            {new Date(result.timestamp).toLocaleString()}
          </p>
        </div>

        <VerdictBadge text={result.analysis} />

        

    
      </div>

      {/* Full Analysis */}

      <div className="flex justify-end mb-4">
  <button
    onClick={() => {
      navigator.clipboard.writeText(result.analysis);
      alert("Analysis copied!");
    }}
    className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-semibold"
  >
    📋 Copy Analysis
  </button>
</div>



      <div
        id="analysis-report"
        className="bg-gray-900 rounded-2xl p-6 border border-gray-800"
>
        <MarkdownRenderer text={result.analysis} />
      </div>

      <p className="text-xs text-gray-600 text-center">
        ⚠️ This is AI-generated analysis for educational purposes only.
        Not financial advice.
      </p>
    </div>
  );
}