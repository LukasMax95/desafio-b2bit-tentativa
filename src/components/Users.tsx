import React from 'react';
import "./Home.css";
import Tasks from "./Tasks.tsx";
import AddTask from "./AddTask.tsx";
import ShadowSuicune from '../assets/DarkSuicune.jpg';
import GentileSuicune from '../assets/SuicuneProfile.jpg';
import {v4} from 'uuid';
import { useNavigate } from 'react-router';



const Users: React.FC = () => {
    let navigate = useNavigate();
    const [tasks, setTasks] = React.useState([
        {
            id: 1,  
            nome: "ShadowSuicune",
            email: "shadowsuicune@mail.com",
            senha: "shadowS45",
            image: ShadowSuicune
        },
        {
            id: 2,
            nome: "GentileSuicune",
            email: "gentilesuicune@mail.com",
            senha: "gentileking77",
            image: GentileSuicune
        }
    ]);
    
    function addUser(nome, email, senha, image){
        const new_user = {
            id: v4(),
            nome: nome,
            email: email,
            senha: senha,
            image: image
        }
        setTasks([... tasks, new_user])
        console.log(new_user)
    }

    function viewUser(task){
        console.log(task);
        const query = new URLSearchParams()
        query.set("nome", task.nome);
        query.set("email", task.email);
        query.set("image", task.image); 
        navigate(`./access?${query.toString()}`)
        //navigate(`./access?${task.nome}&email=${task.email}&image=${task.image}`)
    }

    function removeUser(taskid){
        const new_user = tasks.filter(task => task.id != taskid);
        setTasks(new_user);
    }
    
    return(
        <>
        <AddTask addUser={addUser}/>
        <Tasks users={tasks} removeUser={removeUser} viewUser={viewUser}/>
        </>
    );
}
export default Users;