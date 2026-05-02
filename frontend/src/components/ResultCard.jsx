export default function ResultCard({ result, filename }) {
  if (!result) return null;

  const probability = (result.probability * 100).toFixed(1);
  const isDetected = result.probability > 0.45;

  return (
    <div className="glass rounded-2xl p-6 border border-white/10">
      
      <h2 className="text-xl font-bold mb-4">
        AI Prediction Results
      </h2>

      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="text-sm opacity-60">Source</p>
          <p className="font-semibold">{filename}</p>
        </div>

        <div className="text-right">
          <p className="text-4xl font-bold">
            {probability}%
          </p>
          <p className="text-sm opacity-60">
            Confidence
          </p>
        </div>
      </div>

      {/* 🔥 EXPLANATION */}
      <div className="mt-4 text-sm opacity-80">
        {isDetected ? (
          <p className="text-green-400">
            ✔ Model detected a consistent transit-like dip pattern.
          </p>
        ) : (
          <p className="text-red-400">
            ✖ No stable periodic transit pattern detected. Observed dips are likely noise or stellar variability.
          </p>
        )}
      </div>

    </div>
  );
}