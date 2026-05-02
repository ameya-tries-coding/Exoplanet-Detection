import React, { useState, useRef } from 'react'

const SAMPLE_FILES = [
  { name: 'kepler-452b-Q12.csv', size: '2.4 MB', desc: 'Kepler Quarter 12' },
  { name: 'tess-sec14-TIC381.csv', size: '1.8 MB', desc: 'TESS Sector 14' },
  { name: 'k2-18b-campaign13.csv', size: '3.1 MB', desc: 'K2 Campaign 13' },
]

export default function Upload({ onFileUpload, uploadedFile, onAnalyze, isAnalyzing }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) onFileUpload(file)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) onFileUpload(file)
  }

  const handleSampleClick = (sample) => {
    // Simulate a File object for sample data
    const fakeFile = new File(['flux,time\n0.9998,0.0\n0.9997,0.1'], sample.name, {
      type: 'text/csv',
    })
    onFileUpload(fakeFile)
  }

  return (
    <div className="space-y-6">
      {/* Section header */}
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <div className="w-6 h-px bg-gradient-to-r from-pulse to-transparent" />
          <span className="mono text-xs text-pulse tracking-[0.25em] uppercase">
            Step 01
          </span>
        </div>
        <h2 className="font-syne font-bold text-3xl text-star">
          Upload Photometry Data
        </h2>
        <p className="text-star/40 text-sm max-w-lg">
          Import CSV files from Kepler, TESS, or K2 missions. Columns: time (BJD) and flux (normalized).
        </p>
      </div>

      {/* Main upload zone */}
      <div
        className={`drop-zone glass rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
          isDragging ? 'drag-over' : ''
        } ${uploadedFile ? 'border-pulse/40' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.txt,.fits"
          className="hidden"
          onChange={handleFileChange}
        />

        {uploadedFile ? (
          <div className="space-y-4">
            {/* Success state */}
            <div className="flex justify-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(79,172,254,0.15), rgba(167,139,250,0.1))',
                  border: '1px solid rgba(79,172,254,0.3)',
                }}
              >
                <svg className="w-7 h-7 text-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div>
              <p className="font-syne font-semibold text-star text-lg">{uploadedFile.name}</p>
              <p className="mono text-xs text-star/40 mt-1 tracking-wider">
                {uploadedFile.size ? `${(uploadedFile.size / 1024).toFixed(1)} KB` : 'Sample dataset'} · CSV
              </p>
            </div>
            <button
              className="mono text-xs text-pulse/60 hover:text-pulse transition-colors tracking-wider underline underline-offset-4"
              onClick={(e) => {
                e.stopPropagation()
                onFileUpload(null)
              }}
            >
              Change file
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Upload icon */}
            <div className="flex justify-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'rgba(79,172,254,0.06)',
                  border: '1px solid rgba(79,172,254,0.15)',
                }}
              >
                <svg className="w-7 h-7 text-pulse/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-syne font-medium text-star/80">
                Drop your CSV file here
              </p>
              <p className="mono text-xs text-star/30 tracking-wider">
                or click to browse · .csv · .txt · .fits
              </p>
            </div>
            {/* Accepted formats */}
            <div className="flex justify-center gap-3">
              {['CSV', 'FITS', 'TXT'].map((fmt) => (
                <span
                  key={fmt}
                  className="mono text-[10px] px-2.5 py-1 rounded-md tracking-wider"
                  style={{
                    background: 'rgba(79,172,254,0.06)',
                    border: '1px solid rgba(79,172,254,0.12)',
                    color: 'rgba(79,172,254,0.6)',
                  }}
                >
                  {fmt}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sample datasets */}
      <div className="space-y-3">
        <p className="mono text-[11px] text-star/30 tracking-[0.2em] uppercase">
          — Or try a sample dataset
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          {SAMPLE_FILES.map((sample) => (
            <button
              key={sample.name}
              className="glass glass-hover rounded-xl p-4 text-left space-y-2"
              onClick={() => handleSampleClick(sample)}
            >
              <div className="flex items-center justify-between">
                <svg className="w-4 h-4 text-pulse/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="mono text-[10px] text-star/25 tracking-wider">
                  {sample.size}
                </span>
              </div>
              <div>
                <p className="font-syne font-medium text-sm text-star/80 truncate">
                  {sample.name}
                </p>
                <p className="mono text-[10px] text-star/35 mt-0.5 tracking-wider">
                  {sample.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Analyze button */}
      {uploadedFile && (
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing}
          className="w-full py-4 rounded-2xl font-syne font-bold text-white text-base tracking-wide transition-all duration-300 relative overflow-hidden"
          style={{
            background: isAnalyzing
              ? 'rgba(79,172,254,0.1)'
              : 'linear-gradient(135deg, #4FACFE, #7B6EF6)',
            border: isAnalyzing ? '1px solid rgba(79,172,254,0.2)' : 'none',
            boxShadow: isAnalyzing ? 'none' : '0 0 40px rgba(79,172,254,0.25)',
          }}
        >
          {isAnalyzing ? (
            <span className="flex items-center justify-center gap-3">
              {/* Animated loading dots */}
              <span className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-pulse/60 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </span>
              <span className="mono text-sm text-star/50 tracking-widest">
                RUNNING NEURAL INFERENCE...
              </span>
            </span>
          ) : (
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
              </svg>
              Run AI Analysis
            </span>
          )}
        </button>
      )}
    </div>
  )
}
