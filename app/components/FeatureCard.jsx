export default function FeatureCard({ icon, title, subtitle }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-blue-500 transition-all hover:scale-105">
      <div className="text-3xl">{icon}</div>

      <h3 className="text-white font-bold mt-3">
        {title}
      </h3>

      <p className="text-gray-400 text-sm mt-1">
        {subtitle}
      </p>
    </div>
  );
}