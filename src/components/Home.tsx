// src/components/Home.tsx
import React from 'react';
import './Home.css'
import b2bitLogo from '../assets/B2Bit Logo.png'
import { useNavigate } from 'react-router';
import ShadowSuicune from '../assets/DarkSuicune.jpg'
import GentileSuicune from '../assets/SuicuneProfile.jpg'

const Home: React.FC = () => {
  let navigate = useNavigate();

  let users = [
    {
        nome: "ShadowSuicune",
        email: "shadowsuicune@mail.com",
        senha: "shadowS45",
        image: ShadowSuicune
    },
    {
        nome: "GentileSuicune",
        email: "gentilesuicune@mail.com",
        senha: "gentileking77",
        image: GentileSuicune
    }
  ]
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

        <button className="submit1" onClick={()=>navigate('/contact')}>
          <label className="label1">Sign in</label>
        </button>

        <button className="submit2" onClick={()=>navigate('/about')}>
          <label className="label1">Sign up</label>
        </button>
      </div>
  </>
  );
};

export default Home;