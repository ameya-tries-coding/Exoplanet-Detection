import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Scatter,
} from "recharts";

export default function Graph({ data }) {
  if (!data) {
    return (
      <div className="glass p-6 rounded-xl">
        <p className="text-center opacity-50">
          Upload a file to see light curve
        </p>
      </div>
    );
  }

  const transitPoints = data.filter((d) => d.transit);

  return (
    <div className="glass p-6 rounded-xl">
      <h3 className="mb-4 text-lg font-semibold">
        Light Curve Analysis
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="x" />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />

          {/* Main curve */}
          <Line
            type="monotone"
            dataKey="y"
            stroke="#00d4ff"
            dot={false}
          />

          {/* 🔥 Highlight transit */}
          <Scatter
            data={transitPoints}
            fill="#ff4d6d"
            name="Transit Candidate"
          />
        </LineChart>
      </ResponsiveContainer>

      {transitPoints.length > 0 && (
        <p className="mt-4 text-sm text-red-400">
          ⚠ Detected potential transit region
        </p>
      )}
    </div>
  );
}