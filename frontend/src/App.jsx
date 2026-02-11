import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Skills from './pages/Skills'
import Sessions from './pages/Sessions'
import Chat from './pages/Chat'

import Rewards from './pages/Rewards'
import Feedback from './pages/Feedback'

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/skills" element={<Skills />} />
                    <Route path="/sessions" element={<Sessions />} />
                    <Route path="/chat" element={<Chat />} />

                    <Route path="/rewards" element={<Rewards />} />
                    <Route path="/feedback/:sessionId" element={<Feedback />} />
                </Routes>
            </Router>
        </AuthProvider>
    )
}

export default App

