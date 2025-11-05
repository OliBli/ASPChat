import MainPage from './StyleCode/MainPage';
import LoginPage from './Login/LoginPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <div>
            <MainPage />
            
        </div>
    );
    return (
        <Router>    
            <Routes>
                <Route path="/Login" element={<LoginPage />} />
                <Route path="/Start" element={<MainPage />} />

            </Routes>

        </Router>
    )
}

export default App;
