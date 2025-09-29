// src/components/About.tsx
import React from 'react';
import './About.css';
import b2bitLogo from '../assets/B2Bit Logo.png'
import { useNavigate } from 'react-router';

const About: React.FC = () => {
  let navigate = useNavigate();
  return (
    <>
    <h1 className="title1">Desafio B2bit</h1>
      <div className="card">
        <div className="b2bit">
          <img src={b2bitLogo} className='logo' alt="B2Bit Logo"/>
        </div>
        <div className="slot1">
          <label className='label2'>Email:</label>
          <input
            type="text"
            className="input1"
          />
        </div>
        
        <div className="slot1">
          <label className='label2'>Password:</label>
          <input
            type="password"
            className="input1"
          /> 
        </div>

        <div className="slot1">
          <label className='label2'>Repeat Password:</label>
          <input
            type="password"
            className="input1"
          /> 
        </div>

        <button className="submit1">
          <label className="label1">Submit</label>
        </button>

        <button className="submit2" onClick={()=>navigate('/home')}>
          <label className="label1">Cancel</label>
        </button>
      </div>
    </>
  );
};

export default About;