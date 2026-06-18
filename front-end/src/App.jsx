import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import axios  from "axios"
import NotFound from "./components/NotFound.jsx";
import GoetheB1 from "./pages/GoetheB1.jsx";
import LesenTeil from "./pages/LesenTeil.jsx";
import Lesen from "./pages/Lesen.jsx";


axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("/api/auth/me");
        setUser(res.data);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <>
      <Router>
        <Navbar user={user} setUser={setUser}/>
        <Routes>
          <Route path="/" element={<Home user={user} error={error}/>} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login setUser={setUser} />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register setUser={setUser} />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/goetheb1" element={<GoetheB1/>} />
          <Route path="/lesen/:teil/:ubung" element={<LesenTeil/>} />
          <Route path="/lesen" element={<Lesen/>} />

        </Routes>
      </Router>
    </>
  );
}

export default App;
