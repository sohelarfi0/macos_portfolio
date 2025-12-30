import React from 'react'
import WindowControls from '../../components/WindowControls.jsx';
import { socials } from '../../src/constants';
import  {WindowWrapper} from '../../components/WindowWrapper.jsx';
const Contact = () => {
  return (
   <>
   <div id="window-header">
    <WindowControls target="contact"/>
    <h2>Contact Me</h2>
   </div>
   <div className='p-5 space-y-5'>
    <img src="/images/p.jpg" alt="Photo" 
    className='w-20 rounded-full'/>
    <h3>Let's Connect</h3>
    <p>Feel free to reach out to me via email or social media.</p>
    <ul>
        {socials.map(({id,bg,link,icon,text})=>(
            <li key={id} style={{backgroundColor:bg}}>
                <a href={link}
                target="_blank"
                rel="noopener noreferrer"
                title={text}>
                    <img src={icon} alt={text} className='size-5' />
                    <p>{text}</p>
                </a>
            </li>
        ))}
    </ul>
   </div>
   </>
  )
}

const ContactWindow=WindowWrapper(Contact,"contact");

export default ContactWindow;