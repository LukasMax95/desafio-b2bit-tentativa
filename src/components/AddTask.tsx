import "./Home.css"
import DefaultImage from '../assets/synchro highway.jfif';
import React from "react";
const AddTask:React.FC = (props) => {
    const [nome, setNome] = React.useState("Unknown Suicune");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [repPassword, setRepPassword] = React.useState("");
    const [image, setImage] = React.useState(DefaultImage);

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    
        const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            console.log("Trocando a Imagem!");
            const arquivoSelecionado = event.target.files?.[0];
            
            if (arquivoSelecionado) {
                const imageUrl = URL.createObjectURL(arquivoSelecionado);
                setImage(imageUrl);
            }
        };
        const handleImageClick = () => {
            fileInputRef.current?.click();
        };
        React.useEffect(() => {
              console.log(image);
                return () => {
                    if (image && typeof image === 'string' && image.startsWith('blob:')) {
                        URL.revokeObjectURL(image);
                    }
                };
            }, [image]);
    return(
        <div className="card">
            <div className="b2bit">
                <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef}
                    onChange={handleFileChange} 
                    style={{ display: 'none' }}
                />
                <img 
                    src={image} 
                    className='userimage' 
                    onClick={handleImageClick}
                    style={{ cursor: 'pointer' }}
                />
            </div>
            <div className="slot1">
                <label className='label2'>Nome:</label>
                <input
                    type="text"
                    className="input1"
                    onChange={(event)=>setNome(event.target.value)}
                />
            </div>
            <div className="slot1">
                <label className='label2'>Email:</label>
                <input
                    type="text"
                    className="input1"
                    onChange={(event)=>setEmail(event.target.value)}
                />
            </div>
            
            <div className="slot1">
                <label className='label2'>Password:</label>
                <input
                    type="password"
                    className="input1"
                    onChange={(event)=>setPassword(event.target.value)}
                /> 
            </div>

            <div className="slot1">
                <label className='label2'>Repeat Password:</label>
                <input
                    type="password"
                    className="input1"
                    onChange={(event)=>setRepPassword(event.target.value)}
                /> 
            </div>

            <button className="submit1" onClick={()=>{
                if(!nome.trim() || !email.trim()) {
                    return alert("nome e email não preenchindos");
                }
                if(!password.trim() || (password.length < 6)){
                    return alert("a senha deve ter mais de 6 caracteres");
                }
                if(password != repPassword){
                    console.log({senha: password, senha_rep: repPassword});
                    return alert("as senhas são diferentes");
                }
                props.addUser(nome, email, password, image);
            }}>
                <label className="label1">Submit</label>
            </button>
        </div>
    );
}

export default AddTask;