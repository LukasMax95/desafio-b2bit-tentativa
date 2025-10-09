import { useSearchParams } from "react-router";
import "./Home.css"
import { useNavigate } from "react-router";

function Access(){
    const [searchParams] = useSearchParams();
    const navigare = useNavigate();
    const nome = searchParams.get("nome");
    const email = searchParams.get("email");
    const image = searchParams.get("image");
    return(
            
        <div className="card">
            <div>
                <img 
                    src={image} 
                    className='userimage'
                />
            </div>
            
            
            
            <label className='label1'>
                <b>{nome}</b>
                <br/>
                {email}
            </label>
            <button
                className="submit2"
                onClick={()=>navigare('/userlist')}
            >
                <label className="label1">Voltar</label>
            </button>
        </div>
    );
}

export default Access;