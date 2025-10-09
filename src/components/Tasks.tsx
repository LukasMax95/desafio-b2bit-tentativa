import "./Home.css"
function Tasks(props){
    return(
            <ul>
                {props.users.map((task)=>(
                    <li key={task.id}>
                    <div className="card">
                        <div>
                            <img 
                                src={task.image} 
                                className='userimage'
                            />
                        </div>
                        
                        
                        
                        <label className='label1'>
                            <b>{task.nome}</b>
                            <br/>
                            {task.email}
                        </label>
                        <button
                            className="submit1"
                            onClick={()=>props.viewUser(task)}
                        >
                            <label className="label1">Visualizar</label>
                        </button>
                        <button
                            className="submit2"
                            onClick={()=>props.removeUser(task.id)}
                        >
                            <label className="label1">Deletar</label>
                        </button>
                    </div>
                </li>
                
                ))}
            </ul>
    );
}

export default Tasks;