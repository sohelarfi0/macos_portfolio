import React from 'react'
import {Home,Navbar,Welcome,Dock} from '../components/index.js'
import {Draggable} from 'react-draggable';
import  gsap from 'gsap';
import {Contact,Text,Finder,Resume, Safari, Terminal} from './windows/index.js';
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <Navbar/>
      <Welcome/>
      <Dock/>

      <Terminal/>
      <Safari/>
      <Resume/>
      <Finder/>
      <Text/>
      <Contact/>
      <Home/>
    </main>  )
}

export default App