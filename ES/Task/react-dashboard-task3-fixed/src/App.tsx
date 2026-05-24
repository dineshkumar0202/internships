import { Routes, Route } from "react-router-dom";

import Sidebar from "./WrapperComponents/Sidebar";
import Topbar from "./WrapperComponents/Topbar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Product";
import { Box } from "@mui/material";
// import Favorites from "./pages/Favorites";

function App() {
  return (
    <Box display="flex" height="100vh" bgcolor="#f8fafc">
      <Sidebar />
      <Topbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/product" element={<Products />} />
        {/* <Route path="/favorites" element={<Favorites />} /> */}
      </Routes>
    </Box>
  );
}

export default App;
