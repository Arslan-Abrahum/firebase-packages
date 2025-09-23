import React from "react";
import UCIMAGE from "../assets/battle-images/imgi_3_1599546030876PIvqwGaa.png";
import NewNavbar from "./NewNavbar";

/**
 * TransactionFailed.jsx
 * ----------------------
 * A React component that displays a styled transaction failure screen.
 * Uses a dark blue color scheme for a clean and professional look.
 */

export default function TransactionFailed({
    transaction = {
        number: "YL348025",
        playerId: "45654",
        playerName: "Hello",
        ucPack: "100k",
        status: "Failed",
        issue: "New User in Database",
        paymentMethod: "PayPal",
        cardType: "Card",
        date: "9/13/25 11:08 AM",
        support: "Support@DarkWeb.com",
    },
    onRetry,
}) {
    return (
        <>
            {/* <NewNavbar /> */}
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 p-4">
                <div className="bg-blue-950/70 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-blue-700/50">
                    <div className="flex flex-col items-center py-6 px-4 border-b border-blue-800/50">
                        <img src={UCIMAGE} alt="PUBG UC" className="w-20 mb-3" />
                        <div className="w-14 h-14 rounded-full flex items-center justify-center bg-red-600/20 border border-red-600">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-8 h-8 text-red-500"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-2.47 6.22a.75.75 0 011.06 0L12 9.94l1.41-1.47a.75.75 0 111.06 1.06L13.06 11l1.41 1.47a.75.75 0 11-1.06 1.06L12 12.06l-1.41 1.47a.75.75 0 11-1.06-1.06L10.94 11l-1.41-1.47a.75.75 0 010-1.06z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </div>
                        <h2 className="text-red-400 text-xl font-semibold mt-3">
                            Transaction Failed!
                        </h2>
                    </div>

                    {/* Details */}
                    <div className="p-6 space-y-3 text-sm text-gray-200">
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Transaction No:</span>
                            <span>{transaction.number}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Player ID:</span>
                            <span>{transaction.playerId}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Player Name:</span>
                            <span>{transaction.playerName}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">UC Pack:</span>
                            <span className="text-green-400">{transaction.ucPack}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Status:</span>
                            <span className="text-red-400 font-semibold">{transaction.status}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Issue:</span>
                            <span className="text-red-300">{transaction.issue}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Payment Method:</span>
                            <span>{transaction.paymentMethod}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Card Type:</span>
                            <span>{transaction.cardType}</span>
                        </div>
                        <div className="flex justify-between border-b border-blue-800/40 pb-2">
                            <span className="text-gray-400">Date & Time:</span>
                            <span>{transaction.date}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Contact Support:</span>
                            <a
                                href={`mailto:${transaction.support}`}
                                className="text-blue-400 hover:underline"
                            >
                                {transaction.support}
                            </a>
                        </div>
                    </div>

                    {/* Retry Button */}
                    <div className="p-6 border-t border-blue-800/40 flex justify-center">
                        <button
                            onClick={onRetry}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-2 rounded-full transition duration-300"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4.5 12a7.5 7.5 0 1112.94 4.56M4.5 12h3m-3 0H1.5m17.44 4.56a7.5 7.5 0 01-12.94-4.56"
                                />
                            </svg>
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        </>

    );
}
