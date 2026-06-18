import React from "react";
import { Link } from "react-router-dom";
import Banner from "../components/Banner";

const Home = ({ user, error }) => {
    return (
        <>
        <Banner />
    <div className=" flex items-center justify-center p-4 bg-gray-200">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg text-center">
            

            {error && <p className="text-red-500">{error}</p>}
            {user ? (
                <div className="flex flex-col gap-3">
                    <button className="p-4 bg-gray-400 rounded-lg cursor-pointer">B1 Word</button>
                    <Link to='/goethe' className="p-4 bg-gray-400 rounded-lg cursor-pointer">B1 Lesen</Link>
                    <button className="p-4 bg-gray-400 rounded-lg cursor-pointer">B1 Hören</button>
                    <button className="p-4 bg-gray-400 rounded-lg cursor-pointer">B1 Schreiben</button>
                    {/* <button className="p-4 bg-gray-400 rounded-lg cursor-pointer"></button>                    */}
                </div>
            ) : (
                <div>
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Бэлтгэлдээ зориулж өөрийн Гёте шалгалтыг сонгоно уу</h2>
                <div className="flex flex-col gap-y-4">
                    <Link to='/' className="w-full text-white bg-orange-400 p-3 rounded-md hover:bg-orange-500 font-medium">
                    A1
                    </Link>
                    <Link to='/' className="w-full text-gray-800 bg-gray-300 p-3 rounded-md hover:bg-orange-400 hover:text-white font-medium">
                    A2
                    </Link>
                    <Link to='/goetheb1' className="w-full text-white bg-orange-400 p-3 rounded-md hover:bg-orange-500 font-medium">
                    B1
                    </Link>
                    <Link to='/' className="w-full text-gray-800 bg-gray-300 p-3 rounded-md hover:bg-orange-400 hover:text-white font-medium">
                    B2
                    </Link>
                </div>
                </div>
            )}
        </div>
    </div>
    </>
    );
};

export default Home;