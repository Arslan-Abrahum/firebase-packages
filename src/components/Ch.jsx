import React, { useState, useRef } from "react";
import { FaCcVisa, FaCcMastercard, FaPaypal, FaCcAmex } from "react-icons/fa";

const PaymentGateway = ({ onConfirm }) => {
  const [selectedMethod, setSelectedMethod] = useState("Mastercard");
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);

  const methods = [
    { id: "Mastercard", icon: <FaCcMastercard className="text-4xl text-red-500" />, balance: "15,100" },
    { id: "Visa Card", icon: <FaCcVisa className="text-4xl text-blue-500" />, balance: "17,837" },
    { id: "PayPal", icon: <FaPaypal className="text-4xl text-sky-600" />, balance: "19,340" },
    { id: "Amex", icon: <FaCcAmex className="text-4xl text-indigo-500" />, balance: "23,340" },
  ];

  const handlePinChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newPin = [...pin];
      newPin[index] = value;
      setPin(newPin);

      if (value && index < 3) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const isPinComplete = pin.every((digit) => digit !== "");

  const handleConfirm = () => {
    if (!isPinComplete || !selectedMethod) {
      alert("⚠️ Select your Desired Bank Card and Enter the pin.");
      return;
    }
    onConfirm();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 p-6">
      <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl w-[90%] max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 p-8 border border-blue-400/40">
        
        {/* Left Side */}
        <div className="space-y-6">
          {/* UC Info */}
          <div className="bg-white/10 p-6 rounded-xl border border-blue-300/30">
            <h3 className="text-2xl font-bold text-white mb-3">PUBG UC</h3>
            <p className="text-blue-200 text-lg">(160k) UC</p>
            <p className="text-gray-200">Player ID: <span className="font-semibold text-white">3456</span></p>
            <p className="text-gray-200">Player Name: <span className="font-semibold text-white">Hello</span></p>
          </div>

          {/* Select Payment Method */}
          <div className="bg-white/10 p-6 rounded-xl border border-blue-300/30">
            <h3 className="text-xl font-semibold text-white mb-4">Select Payment Method</h3>
            <div className="space-y-4">
              {methods.map((method) => (
                <div
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`flex justify-between items-center p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                    selectedMethod === method.id
                      ? "border-2 border-blue-400 bg-blue-500/30"
                      : "border border-blue-200/20 hover:bg-blue-400/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {method.icon}
                    <span className="text-white font-semibold text-lg">{method.id}</span>
                  </div>
                  <p className="text-green-400 font-semibold">Balance: Rs: {method.balance}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white/10 p-6 rounded-xl border border-blue-300/30 flex flex-col justify-between">
          {/* Selected Method */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-4">Selected Payment Method</h3>
            <div className="flex items-center justify-between bg-blue-500/20 border border-blue-300/40 p-4 rounded-lg">
              <div className="flex items-center gap-3">
                {methods.find((m) => m.id === selectedMethod)?.icon}
                <span className="text-white font-semibold text-lg">{selectedMethod}</span>
              </div>
              <p className="text-green-400 font-semibold">
                Balance: Rs: {methods.find((m) => m.id === selectedMethod)?.balance}
              </p>
            </div>
          </div>

          {/* Enter PIN */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3">Enter 4-Digit Security PIN</h3>
            <div className="flex gap-4 justify-center">
              {pin.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputRefs.current[i] = el)}
                  type="password"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handlePinChange(e.target.value, i)}
                  className="w-14 h-14 text-center text-2xl font-bold rounded-lg bg-blue-500/20 border border-blue-300/50 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              ))}
            </div>
          </div>

          {/* Confirm Button */}
          <button
            onClick={handleConfirm}
            disabled={!isPinComplete}
            className={`w-full font-bold py-3 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 ${
              isPinComplete
                ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:scale-105"
                : "bg-gray-500 cursor-not-allowed text-gray-300"
            }`}
          >
            ✅ Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;
