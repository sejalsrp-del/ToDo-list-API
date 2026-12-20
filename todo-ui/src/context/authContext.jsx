
import { createContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setAuthToken } from '../api/apiClient';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const navigate = useNavigate();

    const login = (newToken) => {
        setToken(newToken);
        setAuthToken(newToken);
        navigate('/dashboard');
    };

    const logout = () => {
        setToken(null);
        setAuthToken(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
