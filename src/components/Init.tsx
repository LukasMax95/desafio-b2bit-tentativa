// src/components/Contact.tsx
import React from 'react';
import "./Home.css";
import { useNavigate } from 'react-router-dom';

const Init: React.FC = () => {
    const navigate = useNavigate();

  return (
        <button type='submit' className='submit1' onClick={() => navigate("/about", {replace: true})}>
            Iniciar
        </button>
    );
};

export default Init;