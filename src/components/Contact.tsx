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

    const initialUser = {
        nome: "GentileSuicune",
        email: "gentilesuicune@mail.com",
        senha: "gentileking77",
        image: GentileSuicune
    }

  // Função para lidar com a seleção do arquivo
  //const [imagem, setImagem] = React.useState(null); // Inicia com null

  // Use useState para o estado do usuário, para que a imagem seja atualizada corretamente
    const [user, setUser] = React.useState(initialUser);

    // 1. Crie uma Ref para o input de arquivo
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    // 2. Função para lidar com a seleção do arquivo (Tipada corretamente)
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log("Trocando a Imagem!");
        const arquivoSelecionado = event.target.files?.[0]; // Acesso seguro
        
        if (arquivoSelecionado) {
            // Cria um URL para o arquivo selecionado
            const imageUrl = URL.createObjectURL(arquivoSelecionado);
            
            // Atualiza o estado do usuário (e a imagem)
            setUser(prevUser => ({
                ...prevUser, // Mantém os outros dados
                image: imageUrl // Atualiza apenas a imagem
            }));
            
            // Boas práticas: Libere a URL antiga se houver uma (usando useEffect é melhor, mas aqui simplificamos)
            // Se você não for usar o 'setImagem', remova o 'useState(imagem)'
        }
    };

    // 3. Função para simular o clique no input
    const handleImageClick = () => {
        fileInputRef.current?.click(); // Simula o clique no input oculto
    };

    // (Opcional) Limpeza da URL do Objeto
    React.useEffect(() => {
      console.log(user);
        return () => {
            if (user.image && typeof user.image === 'string' && user.image.startsWith('blob:')) {
                URL.revokeObjectURL(user.image);
            }
        };
    }, [user.image]);

    const handleEditName = () => {
        // Usa o prompt() para abrir a caixa de diálogo com input
        const newName = prompt('Digite o novo nome de exibição:');

        // Verifica se o usuário digitou um nome e não deixou o campo vazio
        if (newName && newName.trim() !== '') {
            // Usa setUser para atualizar o estado de forma imutável (copiando o objeto)
            setUser(prevUser => ({
                ...prevUser, // Mantém todos os outros campos (email, senha, image)
                nome: newName.trim(), // Atualiza apenas o nome
            }));
            console.log(`Nome alterado para: ${newName.trim()}`);
        } else if (newName !== null) {
            // Caso o usuário tenha deixado o campo vazio e clicado em OK
            alert('O nome não pode ser vazio.'); 
        }
        // Se newName for null, o usuário clicou em Cancelar, e nada acontece.
    };

  return (
    <>
        <h1>Contact Us</h1>
        <div className="card">
          {/* 4. Input de arquivo: DEVE SER SEPARADO E OCULTO */}
                <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef} // Anexa a Ref
                    onChange={handleFileChange} 
                    style={{ display: 'none' }} // Esconde
                />
                {/* 5. Imagem: Responsável por acionar o clique */}
                <img 
                    src={user.image} 
                    className='userimage' 
                    onClick={handleImageClick}
                    style={{ cursor: 'pointer' }}
                />
            <label className='label1'>
                <b>{user.nome}</b>
                <br/>
                {user.email}
            </label>
            <button type='submit' className='submit1' onClick={handleEditName}>
              Editar Nome
            </button>
            <button type='submit' className='submit1' onClick={()=>navigate('/home')}>
                Sair
            </button>
        </div>
    </>
    );
};

export default Contact;