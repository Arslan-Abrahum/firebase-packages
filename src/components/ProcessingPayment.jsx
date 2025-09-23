import React from "react";

const ProcessingPayment = () => (
  <div className="flex items-center justify-center min-h-screen bg-black/60">
    <div className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl text-center shadow-xl border border-blue-300/40">
      <div className="w-12 h-12 border-4 border-t-blue-400 border-gray-300 rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-white text-xl font-semibold">Processing Payment...</p>
    </div>
  </div>
);

export default ProcessingPayment;
