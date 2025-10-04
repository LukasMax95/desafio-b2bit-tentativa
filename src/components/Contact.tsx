// src/components/Contact.tsx
import React from 'react';
import "./Home.css";
import ShadowSuicune from '../assets/DarkSuicune.jpg'
import GentileSuicune from '../assets/SuicuneProfile.jpg'
import { useNavigate } from 'react-router';

type ImageSource = string | null;

const Contact: React.FC = () => {
  let navigate = useNavigate();
    const [selectedImage, setSelectedImage] = React.useState(null);

    const user = {
        nome: "GentileSuicune",
        email: "gentilesuicune@mail.com",
        senha: "gentileking77",
        image: GentileSuicune
    }
    const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Função para lidar com a seleção do arquivo
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; // Pega o primeiro arquivo selecionado

    if (file) {
      // Cria uma URL temporária para o arquivo selecionado
      const newImageUrl = URL.createObjectURL(file);
      
      // Se já houver uma imagem anterior, revoga a URL antiga para liberar memória
      if (selectedImage) {
        URL.revokeObjectURL(selectedImage);
      }
      if(newImageUrl){
        user.image = newImageUrl;
      }
      
    }
    };

    const handleImageClick = () => {
        // Simula um clique no input de arquivo oculto, abrindo a caixa de diálogo
        fileInputRef.current?.click();
    };

    React.useEffect(() => {
    return () => {
      if (selectedImage) {
        URL.revokeObjectURL(selectedImage);
      }
    };
  }, [selectedImage]);
  return (
    <>
        <h1>Contact Us</h1>
        <div className="card">
            <div onClick={handleImageClick}>
                <img 
                    src={user.image} 
                    className='userimage' 
                    onClick={handleImageClick}
                />
            </div>
            
            
            
            <label className='label1'>
                <b>{user.nome}</b>
                <br/>
                {user.email}
            </label>
            <button type='submit' className='submit1' onClick={()=>navigate('/home')}>
                Sair
            </button>
        </div>
    </>
    );
};

export default Contact;