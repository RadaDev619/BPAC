import React, { useState, useEffect } from 'react';
import petLogo from '../assets/pet-logo.png';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('shelter');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorActive, setCursorActive] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    document.body.style.cursor = 'none';
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.style.cursor = '';
    };
  }, []);

  const handleInteractionStart = () => {
    setCursorActive(true);
    setTimeout(() => setCursorActive(false), 200);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed.');
        return;
      }

      if (rememberMe) {
        localStorage.setItem('token', data.token);
      } else {
        sessionStorage.setItem('token', data.token);
      }

      console.log('Logged in as:', data.user);

      // Navigate based on role (customize per your app)
      if (data.user.role === 'shelter') {
        navigate('/shelter');
      } else if (data.user.role === 'vet') {
        navigate('/vet');
      } else if (data.user.role === 'petadopter') {
        navigate('/user'); 
      }
      else {
        navigate('/adopter/home');
      }

    } catch (err) {
      console.error(err);
      setError('Server error. Please try again later.');
    }
  };

  return (
    <div className="relative bg-white overflow-hidden h-screen">
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        transform: `translate(${cursorPos.x - 16}px, ${cursorPos.y - 16}px)`,
        transition: 'all 0.2s ease-out',
        width: cursorActive ? '20px' : '40px',
        height: cursorActive ? '20px' : '40px',
        borderRadius: '50%',
        opacity: cursorActive ? 0.8 : 0.3,
        backgroundColor: cursorActive ? '#1A1A1A' : '#FFD92F',
        zIndex: 100,
      }}></div>

      <div className="max-w-7xl mx-auto h-full flex items-center justify-center">
        <div className="bg-white shadow-xl rounded-3xl md:grid md:grid-cols-2">
          <div className="p-14 md:p-24">
            <div className="flex justify-center">
              <img src={petLogo} alt="Pet Care Logo" className="h-14" />
              <h1 className="ml-3 text-4xl font-bold" style={{ color: '#FFD92F' }}>Pet Care</h1>
            </div>

            <h2 className="mt-8 text-center text-3xl font-semibold text-gray-900">Sign In To Continue</h2>

            <form className="mt-10 space-y-6" onSubmit={handleLogin}>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-5 py-4 rounded relative">
                  <strong className="font-bold">Error: </strong>
                  <span>{error}</span>
                </div>
              )}

              <input
                type="text"
                placeholder="Username"
                className="w-full px-4 py-3 border rounded-md"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onFocus={handleInteractionStart}
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 border rounded-md"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={handleInteractionStart}
              />

              <select
                className="w-full px-4 py-3 border rounded-md"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                onFocus={handleInteractionStart}
              >
                <option value="shelter">Shelter Admin</option>
                <option value="vet">Veterinary Authority</option>
                <option value="petadopter">Pet Adopter</option>
              </select>

              <div className="flex justify-between items-center">
                {/* <label className="flex items-center text-gray-900 text-sm">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="mr-2"
                  />
                  Remember me
                </label> */}

                {/* <a href="#" className="text-sm text-yellow-600 hover:underline">Forgot Password?</a> */}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-md"
              >
                Login
              </button>
            </form>
          </div>

          <div className="hidden md:block relative">
            <img
              src="https://media.istockphoto.com/id/638374544/photo/beautiful-domestic-orange-cat-portrait-looking-ginger-cat.webp?s=612x612&w=0&k=20&c=aqoQRwmsfirYQJi8PvyXC09J0dTxAQ-uUQyj4U5TLe4="
              alt="Dog"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-20"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
