import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CreatePost from "./pages/CreatePost";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <BrowserRouter>
      <div style={{display:"flex"}}>

        <Sidebar/>

        <div style={{flex:1, padding:"20px"}}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreatePost />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
