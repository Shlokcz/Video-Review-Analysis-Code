"use client"

import React, { useRef, useState } from "react";
import styles from "./hero.module.css";
import mockData from "../../../video-review-mock-data.json";

const Hero = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);
  const [analysisStarted, setAnalysisStarted] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [transcriptExpanded, setTranscriptExpanded] = useState(false);

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      alert("Please select a valid video file.");
      return;
    }
    const url = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(url);
    setVideoLoaded(false);
    setPreviewReady(false);
    setAnalysisStarted(false);
  };

  const handleAnalyzeClick = () => {
    if (!selectedFile) return;
    setAnalysisStarted(true);

    // For now we use mock data from JSON on analyze click
    // You can replace this with the real API response later.
    const scenario = mockData.scenarios[0];
    setAnalysisResult(scenario.result);
  };

  return (
    <div className={styles.hero}>
      <h1>Upload Video Reviews</h1>
      <h2>Get transcript, summary, and</h2>
      <h2>sentiment highlights.</h2>
      <div className={styles.mainContainer}>
        <div className={styles.uplodVideoContainer}>
          <h5>1. upload your review video</h5>
          <p>Supported formats: MP4, AVI, MOV, WEBM, MKV</p>
          <input
            type="file"
            accept="video/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
          <button onClick={handleChooseFile}>Choose File</button>
          <button
            className={styles.analyzeButton}
            onClick={handleAnalyzeClick}
            disabled={!videoLoaded}
            // style={{ marginLeft: "0.5rem" }}
          >
            Analyze Review
          </button>
        </div>

        {selectedFile && (
          <div className={styles.previewVideoContainer}>
            <h5>2. preview your uploaded video</h5>
            <video
              className={styles.previewVideo}
              src={previewUrl}
              controls
              onLoadedData={() => {
                setVideoLoaded(true);
                setPreviewReady(true);
              }}
            />
            {!previewReady && <p>Uploading and preparing preview...</p>}
          </div>
        )}

        {previewReady && (
          <div className={styles.analysisContainer}>
            <h5>3. view analysis results</h5>
            {analysisStarted && analysisResult ? (
              <>
                <div className={styles.analysisBlock}>
                  <div className={styles.collapsibleHeader} onClick={() => setTranscriptExpanded((current) => !current)}>
                    <span>Transcript</span>
                    <span>{transcriptExpanded ? "▼" : "▶"}</span>
                  </div>
                  {transcriptExpanded && (
                    <div className={styles.collapsibleContent}>
                      {analysisResult.transcript_text}
                    </div>
                  )}
                </div>

                <div className={styles.summaryBox}>
                  <strong>Summary</strong>
                  <p>{analysisResult.summary}</p>
                </div>

                <div className={styles.sideBySideReviews}>
                  <div className={styles.positiveBox}>
                    <strong>Positive review</strong>
                    <p>{analysisResult.positive_review || "N/A"}</p>
                    <ul>
                      {analysisResult.positive_points.map((item, index) => (
                        <li key={`pos-${index}`}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.negativeBox}>
                    <strong>Negative review</strong>
                    <p>{analysisResult.negative_review || "N/A"}</p>
                    <ul>
                      {analysisResult.negative_points.length > 0 ? (
                        analysisResult.negative_points.map((item, index) => (
                          <li key={`neg-${index}`}>{item}</li>
                        ))
                      ) : (
                        <li>No major negative points</li>
                      )}
                    </ul>
                  </div>
                </div>

                <p><strong>Language:</strong> {analysisResult.language}</p>
                <p><strong>Duration:</strong> {analysisResult.duration_seconds} sec</p>
              </>
            ) : analysisStarted ? (
              <p>Analyzing your video... (result will show up here)</p>
            ) : (
              <p>Click Analyze Review to start analysis.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Hero;
