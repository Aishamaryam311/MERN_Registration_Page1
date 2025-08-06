import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import ViewApplicants from "./pages/ViewApplicants";


const App = () =>{
  return(
    <Router>
      <Routes>
        <Route path = "/" element = {< Home/>}/>
        <Route path = "/register" element = {<Register/>}/>
        <Route path = "/admin" element = {<Admin/>}/> 
        <Route path = "/view" element = {<ViewApplicants/>}/>
      </Routes>
    </Router>
  );
};

export default App;
