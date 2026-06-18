import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = ({user, setUser}) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await axios.post("/api/auth/logout");
        setUser(null);
        navigate("/");
    }
    return(
     <nav className="bg-gray-800 p-4 text-white flex justify-between items-center">
        <Link to="/" className="font-bold">
        <div className="flex items-center gap-1">
            <h1 className="text-white font-bold text-sm sm:text-lg">
              <b className="text-orange-400">Герман хэл</b>ний шалгалтанд бэлдэх
            </h1>
          </div>
        </Link>
        <div>
            {user ? (
                <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
                    Logout
                </button>
            ) : (
                <>
                <Link to="/login" className="mx-2">Login</Link>
                <Link to="/register" className="mx-2">Register</Link>

                </>
            )}
        </div>
     </nav>
     )
};

export default Navbar;