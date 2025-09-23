import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import NewNavbar from "./NewNavbar";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

import UCIMAGE from '../assets/battle-images/imgi_3_1599546030876PIvqwGaa.png';
import Logo from '../assets/battle-images/imgi_1_pubg_PNG12.png'
import { useSelector, useDispatch } from "react-redux";


const Checkout = () => {
    const [currentPackage, setCurrentPackage] = useState(null);
    let { id } = useParams();
    console.log('userId: ', id);
    const packages = useSelector(state => state.packages.packages)
    console.log(packages);


    useEffect(() => {
        if (packages?.length && id) {
            const foundPackage = packages.find((ele) => String(ele.id) === String(id));
            setCurrentPackage(foundPackage || null);
        }
    }, [id, packages.length]);

    console.log("currentPackage: ", currentPackage);

    useEffect(() => {
        if (currentPackage) {
            localStorage.setItem("playerPackage", JSON.stringify(currentPackage));
            console.log("Saved to localStorage:", currentPackage);
        }
    }, [currentPackage]);

    return (    
        <>
            <NewNavbar />
            <div className="min-h-screen flex items-start justify-center bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500">
                <div className="bg-white/10 backdrop-blur-md shadow-xl rounded-2xl w-[60%] p-6 text-center border border-blue-400/30 mt-16 flex flex-col justify-center items-center">

                    {/* Title */}
                    <h2 className="text-5xl font-bold text-white mb-2">Checkout</h2>
                    <div className="w-22 h-1 bg-blue-400 mx-auto mb-6 rounded-full"></div>

                    {/* UC Image + Info */}
                    <div className="flex flex-col items-center w-full shadow-2xl rounded-3xl p-16">
                        <img
                            src={UCIMAGE}
                            alt="PUBG UC"
                            className="w-44 h-20 mb-4"
                        />
                        <h3 className="text-3xl font-semibold text-white">PUBG UC</h3>
                        <p className="text-green-400 text-3xl font-bold">{currentPackage && currentPackage?.name}</p>
                    </div>

                    {/* Checkout Button */}
                    <Link to={'/home/success/payment'} className="w-[60%]" >
                        <button className="transition-all duration-300 w-full hover:border-2 hover:border-white cursor-pointer mt-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold py-3 flex items-center justify-center gap-3 text-2xl rounded-xl shadow-md hover:scale-105 ">
                            <IoMdCheckmarkCircleOutline className="text-white text-center" /> Checkout
                        </button>
                    </Link>
                </div>
            </div>
        </>

    );
};

export default Checkout;
