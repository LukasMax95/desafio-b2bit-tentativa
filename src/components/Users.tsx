import React from 'react';
import "./Home.css";
import Tasks from "./Tasks.tsx";
import ShadowSuicune from '../assets/DarkSuicune.jpg'
import GentileSuicune from '../assets/SuicuneProfile.jpg'



const Users: React.FC = () => {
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
    return(
        <>
        <Tasks users={tasks}/>
        </>
    );
}
export default Users;