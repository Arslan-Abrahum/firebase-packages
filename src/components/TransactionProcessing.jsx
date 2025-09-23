import React, { useEffect, useRef, useState } from "react";
import UCIMAGE from "../assets/battle-images/imgi_3_1599546030876PIvqwGaa.png";

/**
 * TransactionPayment.jsx
 * ----------------------
 * A single-file React + Tailwind component that shows an animated progress bar
 * with per-step messages for a payment/transaction flow (PUBG UC example).
 *
 * Features:
 * - Smooth, hardware-friendly progress animation using requestAnimationFrame
 * - Per-step title + message that update as the progress advances
 * - Step indicators (dots + labels) that reflect current progress
 * - Accessible: role=progressbar + aria-valuenow/aria-valuemin/aria-valuemax
 * - Customizable via props: `steps`, `totalDuration`, `image`, `onComplete`
 *
 * Usage:
 * import TransactionPayment from "./TransactionPayment";
 * <TransactionPayment totalDuration={8000} onComplete={() => console.log('done')} />
 *
 */

const DEFAULT_STEPS = [
  { title: "Initiating", message: "Connecting to server..." },
  { title: "Verifying", message: "Verifying payment details..." },
  { title: "Processing", message: "Completing purchase..." },
  { title: "Finalizing", message: "Finalizing transaction..." },
  { title: "Completed", message: "Transaction successful!" },
];

export default function TransactionPayment({
  steps = DEFAULT_STEPS,
  totalDuration = 7000, // total animation time in ms
  image = UCIMAGE,
  onComplete,
}) {
  const [progress, setProgress] = useState(0); // 0..100
  const [currentStep, setCurrentStep] = useState(0);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    // Start animation
    startRef.current = performance.now();
    const stepCount = steps.length;

    function tick(now) {
      const elapsed = Math.max(0, now - startRef.current);
      const pct = Math.min(100, (elapsed / totalDuration) * 100);
      setProgress(pct);

      // Map percentage to step index (0 .. stepCount-1)
      const index = Math.min(stepCount - 1, Math.floor((pct / 100) * stepCount));
      setCurrentStep(index);

      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        // complete
        if (typeof onComplete === "function") onComplete();
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalDuration, JSON.stringify(steps)]);

  const percent = Math.round(progress);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-900 via-purple-700 to-purple-500 p-4">
      <div
        className="bg-white/6 backdrop-blur-lg p-8 rounded-2xl text-center shadow-2xl border border-blue-300/30 w-full max-w-lg"
        aria-busy={progress < 100}
      >
        <h2 className="text-green-400 text-3xl font-bold mb-1">PUBG UC</h2>
        <p className="text-gray-200 text-sm mb-4">{steps[currentStep]?.title}</p>

        <img src={image} alt="PUBG UC" className="mx-auto w-28 mb-5" />

        {/* progress bar container */}
        <div
          className="relative w-full bg-gray-600/30 rounded-full h-4 overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="Transaction progress"
        >
          {/* animated fill */}
          <div
            className="absolute left-0 top-0 bottom-0 rounded-full"
            style={{
              width: `${progress}%`,
              transition: "width 180ms linear",
              background: "linear-gradient(90deg,#06b6d4,#34d399,#f6e05e)",
              boxShadow: "0 6px 20px rgba(52,211,153,0.16)",
            }}
          />

          {/* overlay text inside bar */}
          <div className="relative z-10 flex items-center justify-between px-3 h-4">
            <div className="text-xs text-white/90 truncate">{steps[currentStep]?.message}</div>
            <div className="text-xs text-white/90 font-mono">{percent}%</div>
          </div>
        </div>

        {/* step indicators */}
        <div className="flex items-center justify-between mt-4 gap-3">
          {steps.map((s, i) => {
            const active = i <= currentStep;
            return (
              <div key={i} className="flex-1 text-center">
                <div
                  className={`mx-auto w-3 h-3 rounded-full mb-2 transform transition-transform duration-300 ${
                    active ? "scale-100 bg-green-400 shadow-md" : "scale-90 bg-gray-500"
                  }`}
                />
                <div className={`text-[10px] truncate ${active ? "text-white" : "text-gray-300"}"`}>
                  {s.title}
                </div>
              </div>
            );
          })}
        </div>

        {/* actions / final state */}
        <div className="mt-6">
          {percent >= 100 ? (
            <div className="inline-flex items-center gap-2 bg-green-600/20 text-green-100 px-4 py-2 rounded-full mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M2.25 12a9.75 9.75 0 1119.5 0 9.75 9.75 0 01-19.5 0zm13.47-2.28a.75.75 0 10-1.06-1.06L10 12.34l-1.72-1.72a.75.75 0 10-1.06 1.06l2.25 2.25c.3.3.77.3 1.06 0l4.24-4.24z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-medium">Success</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  // cancel simply jumps to complete state for now
                  setProgress(100);
                }}
                className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm hover:bg-white/20"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  // fast-forward
                  setProgress(100);
                }}
                className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm hover:bg-white/20"
              >
                Fast-forward
              </button>
            </div>
          )}
        </div>

        {/* small styles for pulse (used implicitly via transform) */}
        <style>{`
          @keyframes pulse-step {
            0% { transform: scale(1); }
            50% { transform: scale(1.08); }
            100% { transform: scale(1); }
          }
        `}</style>
      </div>
    </div>
  );
}
