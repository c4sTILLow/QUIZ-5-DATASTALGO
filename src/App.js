import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import { loadUserFromStorage } from './redux/slices/userAuthSlice';

function App() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.userAuth);

  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-dark-300">
      <Routes>
        <Route 
          path="/login" 
          element={userInfo ? <Navigate to="/" replace /> : <LoginScreen />} 
        />
        <Route 
          path="/register" 
          element={userInfo ? <Navigate to="/" replace /> : <RegisterScreen />} 
        />
        <Route 
          path="/" 
          element={userInfo ? <HomeScreen /> : <Navigate to="/login" replace />} 
        />
      </Routes>
    </div>
  );
}

export default App;
