import React, { useState, useEffect } from "react";
import PaymentGateway from "../components/PaymentGateway";
import ProcessingPayment from "../components/ProcessingPayment";
import PaymentSuccessful from "../components/PaymentSuccessful";
import TransactionProcessing from "../components/TransactionProcessing";
import { useNavigate } from "react-router-dom";

const PaymentFlow = () => {
    const [stage, setStage] = useState("gateway");
    const navigate = useNavigate();

    const handleConfirm = () => {
        setStage("processing")
        console.log('workings');
    };

    useEffect(() => {
        if (stage === "processing") {
            setTimeout(() => setStage("success"), 3000);
        } else if (stage === "success") {
            setTimeout(() => setStage("transaction"), 3000);
        } else if (stage === "transaction") {
            setTimeout(() => navigate("/home/success/transaction"), 2000);
        }
    }, [stage, navigate]);

    if (stage === "processing") return <ProcessingPayment />;
    if (stage === "success") return <PaymentSuccessful />;
    if (stage === "transaction") return <TransactionProcessing />;

    return <PaymentGateway onConfirm={handleConfirm} />;
};

export default PaymentFlow;