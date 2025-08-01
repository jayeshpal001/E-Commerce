import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import TopBanner from './components/TopBanner';
import Navbar from './components/Navbar';
import SubscribeFooter from './components/SubscribeFooter';
import Login from './pages/Login';
function App() {
  return (
    <div className="font-sans bg-white min-h-screen">
      <TopBanner />
      <Navbar />
      <Routes>

        <Route path='/' element={ <Home />} />
        <Route path='/signUp' element={ <SignUp />} />
        <Route path='/login' element={ <Login />} />
        
      </Routes>
      <SubscribeFooter/>
    </div>
  );
}

export default App;
