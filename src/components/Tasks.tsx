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
                    </div>
                </li>
                ))}
            </ul>
    );
}

export default Tasks;