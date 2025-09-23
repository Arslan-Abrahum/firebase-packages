import React, { useState, useRef, useEffect } from "react";
import { FaCcVisa, FaCcMastercard, FaPaypal, FaCcAmex } from "react-icons/fa";
import NewNavbar from "./NewNavbar";

const PaymentGateway = ({onConfirm}) => {
    const [selectedMethod, setSelectedMethod] = useState("");
    const [pin, setPin] = useState(["", "", "", ""]);
    const inputsRef = useRef([]);
    const [timeLeft, setTimeLeft] = useState("");
    const [name, setName] = useState(localStorage.getItem('playerName') || '')
    const [packageP, setPackage] = useState(() => {
        let packageB = localStorage.getItem('playerPackage')
        if (packageB) {
            return JSON.parse(packageB)
        }
        else {
            return []
        }

    })


    const methods = [
        { id: "Mastercard", icon: <FaCcMastercard className="text-4xl text-red-500" />, balance: "15,100" },
        { id: "Visa Card", icon: <FaCcVisa className="text-4xl text-blue-500" />, balance: "17,837" },
        { id: "PayPal", icon: <FaPaypal className="text-4xl text-sky-600" />, balance: "19,340" },
        { id: "Amex", icon: <FaCcAmex className="text-4xl text-indigo-500" />, balance: "23,340" },
    ];

    // Handle PIN change & auto move
    const handlePinChange = (value, index) => {
        if (/^[0-9]?$/.test(value)) {
            const newPin = [...pin];
            newPin[index] = value;
            setPin(newPin);

            if (value && index < inputsRef.current.length - 1) {
                inputsRef.current[index + 1].focus();
            }
        }

    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !pin[index] && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    // Handle Confirm
    const handleConfirm = () => {
        if (!selectedMethod || pin.some((digit) => digit === "")) {
            alert("Select your Desired Bank Card and Enter the pin.");
            return;
        }
        onConfirm();
        console.log("Proceeding with:", selectedMethod, pin.join(""));
    };

    const isPinComplete = pin.every((digit) => digit !== "");

    // Countdown logic
    useEffect(() => {
        const updateCountdown = () => {
            const now = new Date();
            const tomorrow = new Date();
            tomorrow.setHours(24, 0, 0, 0); // midnight

            const diff = tomorrow - now;

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            setTimeLeft(
                `${hours.toString().padStart(2, "0")}:${minutes
                    .toString()
                    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
            );
        };

        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, []);

    const date = new Date().toLocaleDateString();

    return (
        <>
            <NewNavbar />
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 p-6">
                <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl w-[90%] max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 p-8 border border-blue-400/40">

                    {/* Left Side - UC Info & Payment Methods */}
                    <div className="space-y-6">
                        {/* UC Info */}
                        <div className="bg-white/10 p-6 rounded-xl border border-blue-300/30">
                            <h3 className="text-2xl font-bold text-white mb-3">PUBG UC</h3>
                            <p className="text-blue-200 text-lg">(160k) UC</p>
                            <p className="text-gray-200">Player ID: <span className="font-semibold text-white">{packageP.id}</span></p>
                            <p className="text-gray-200">Player Name: <span className="font-semibold text-white">{name}</span></p>
                        </div>

                        {/* Select Payment Method */}
                        <div className="bg-white/10 p-6 rounded-xl border border-blue-300/30">
                            <h3 className="text-xl font-semibold text-white mb-4">Select Payment Method</h3>
                            <div className="space-y-4">
                                {methods.map((method) => (
                                    <div
                                        key={method.id}
                                        onClick={() => setSelectedMethod(method.id)}
                                        className={`flex justify-between items-center p-4 rounded-xl cursor-pointer transition-all duration-300 ${selectedMethod === method.id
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

                    {/* Right Side - Selected Method, PIN & Countdown */}
                    <div className="bg-white/10 p-6 rounded-xl border border-blue-300/30 flex flex-col justify-between">
                        {/* Selected Method */}
                        <div className="mb-6">
                            <h3 className="text-xl font-semibold text-white mb-4">Selected Payment Method</h3>
                            {selectedMethod ? (
                                <div className="flex items-center justify-between bg-blue-500/20 border border-blue-300/40 p-4 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        {methods.find((m) => m.id === selectedMethod)?.icon}
                                        <span className="text-white font-semibold text-lg">{selectedMethod}</span>
                                    </div>
                                    <p className="text-green-400 font-semibold">
                                        Balance: Rs: {methods.find((m) => m.id === selectedMethod)?.balance}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-blue-200 italic">Please select a payment method</p>
                            )}
                        </div>

                        {/* Enter PIN */}
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-white mb-3">Enter 4-Digit Security PIN</h3>
                            <div className="flex gap-4 justify-center">
                                {pin.map((digit, i) => (
                                    <input
                                        key={i}
                                        type="password"
                                        maxLength="1"
                                        value={digit}
                                        onChange={(e) => handlePinChange(e.target.value, i)}
                                        onKeyDown={(e) => handleKeyDown(e, i)}
                                        ref={(el) => (inputsRef.current[i] = el)}
                                        className="w-14 h-14 text-center text-2xl font-bold rounded-lg bg-blue-500/20 border border-blue-300/50 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Countdown Timer */}
                        <div className="bg-white/10 p-4 rounded-lg text-white text-center mb-6">
                            <p>Date: {date}</p>
                            <p>Time Remaining Today: {timeLeft}</p>
                        </div>

                        {/* Confirm Button */}
                        <button
                            onClick={handleConfirm}
                            disabled={!selectedMethod || !isPinComplete}
                            className={`w-full py-3 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 font-bold 
              ${!selectedMethod || !isPinComplete
                                    ? "bg-gray-400 text-gray-200 hover:cursor-not-allowed"
                                    : "bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:scale-105"
                                }`}
                        >
                            Confirm Payment
                        </button>
                    </div>
                </div>
            </div>
        </>

    );
};

export default PaymentGateway;
