import React from "react";

const PaymentSuccessful = () => (
  <div className="flex items-center justify-center min-h-screen bg-black/60">
    <div className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl text-center shadow-xl border border-green-400/40">
      <div className="text-green-400 text-5xl mb-3">✔</div>
      <p className="text-green-400 text-2xl font-bold">Payment Successful!</p>
    </div>
  </div>
);

export default PaymentSuccessful;
