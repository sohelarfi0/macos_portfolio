import React from 'react'
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import { useLocationStore } from '../stores/locationStore.js';
import { useWindowStore } from '../stores/windowStore.js';
// import location from '../data/location.js';



const projects=location.work?.children ??[];


const Home = () => {
    const {setActiveLocation}=useLocationStore();
    const{openWindow}=useWindowStore();

    const handleOpenProjectFinder=(project)=>{
        setActiveLocation(project);
        openWindow('Finder');
    };

    useGSAP(()=>{
        Draggable.create(".folder");

    },[]);

  return (
    <section id="home">
        <ul>
            {projects.map((project)=>(
                <li 
                key={project.id}
                className={clsx("group folder",project.windowPosition)}
                onClick={()=>handleOpenProjectFinder(project)}>
                    <img src="/images/folder.png" alt={project.name}/>
                    <p>{project.name}</p>

                </li>
            ))}
        </ul>

    
    </section>
  )
}

export default Home