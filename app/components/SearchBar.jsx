export default function SearchBar({
  company,
  setCompany,
  loading,
  researchCompany,
  exampleCompanies,
}) {
  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-xl">
      <label className="block text-sm text-gray-400 mb-3 font-medium">
        Enter any public company name
      </label>

      <div className="flex gap-3">
        <input
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          placeholder="e.g. Apple, Tesla..."
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && researchCompany()}
        />

        <button
          onClick={() => researchCompany()}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 text-white px-6 py-3 rounded-xl"
        >
          {loading ? "Researching..." : "Analyze →"}
        </button>
      </div>

      <div className="flex gap-2 mt-4 flex-wrap">
        <span className="text-xs text-gray-500 mt-1">Try:</span>

        {exampleCompanies.map((c) => (
          <button
            key={c}
            onClick={() => {
              setCompany(c);
              researchCompany(c);
            }}
            className="text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 px-3 py-1 rounded-full"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}