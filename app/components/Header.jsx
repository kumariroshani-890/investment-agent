export default function Header() {
  return (
    <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-gray-900 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center gap-4">

          <div className="text-5xl">
            📈
          </div>

          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI Investment Research Agent
            </h1>

            <p className="text-gray-400 mt-2">
              Real-time AI Powered Investment Analysis
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}