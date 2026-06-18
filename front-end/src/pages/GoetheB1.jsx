import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function GoetheB1() {
  // const [locations, setLocations] = useState([]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const res = await axios.get("/api/locations");
  //     setLocations(res.data);
  //   };
  //   fetchData();
  // }, []);

  return (
    <>
    <div className="flex items-center justify-center w-full h-screen">
      <div className="flex flex-row gap-2 bg-gray-200 px-3">
        <Link
          to="/lesen"
          className="w-full text-white bg-orange-400 p-3 rounded-md hover:bg-orange-500 font-medium text-2xl"
        >
          Lesen
        </Link>
        <Link
          to="/"
          className="w-full text-gray-800 bg-gray-300 p-3 rounded-md hover:bg-orange-400 hover:text-white font-medium text-2xl"
        >
          Wortschatz
        </Link>
        <Link
          to="/"
          className="w-full text-white bg-orange-400 p-3 rounded-md hover:bg-orange-500 font-medium text-2xl"
        >
          Schreiben
        </Link>
        <Link
          to="/"
          className="w-full text-gray-800 bg-gray-300 p-3 rounded-md hover:bg-orange-400 hover:text-white font-medium text-2xl"
        >
          Hören
        </Link>
      </div>
      </div>
    </>
  );
}
