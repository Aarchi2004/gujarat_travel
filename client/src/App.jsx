import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AgentPanel from './components/AgentPanel';
import AdminPanel from './components/AdminPanel';
import TouristPanel from './components/TouristPanel';
import Login from './components/Login';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/agent" element={<AgentPanel />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/tourist" element={<TouristPanel />} />
            </Routes>
        </Router>
    );
}

export default App;
