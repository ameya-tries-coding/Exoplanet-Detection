import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Upload from "./components/Upload";
import Graph from "./components/Graph";
import ResultCard from "./components/ResultCard";
import { processCSV } from "./utils/processCSV";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [graphData, setGraphData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = async (f) => {
    setFile(f);
    setResult(null);

    if (!f) return;

    // 🔥 READ FILE CONTENT
    const text = await f.text();

    // 🔥 PROCESS CSV → GRAPH DATA
    const processed = processCSV(text);

    setGraphData(processed);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }

    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />

      <div className="max-w-6xl mx-auto px-6 py-20 space-y-16">
        <Upload
          onFileUpload={handleFileUpload}
          uploadedFile={file}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
        />

        <Graph data={graphData} />

        {result && (
          <ResultCard
            filename={file?.name}
            result={result}
          />
        )}
      </div>
    </div>
  );
}