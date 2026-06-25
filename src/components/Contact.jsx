import React from 'react'
import { Element } from "react-scroll";
const Contact = () => {
  return (
    <div id='Contact ' className='bg-black pb-30'>
         <h1 className=' flex justify-center  text-4xl m-12 pb-20 pt-9'>Contact Me</h1>


 <div className='flex justify-center gap-40 '>
    <div className='ml-30 text-white '> 
        
        
        <h4>+91-7599294430</h4>
        <h4>nitish.johri@gmail.com</h4>
        <h4>LinkedIn</h4>
        <h4>GitHub</h4> 
        <h4>Twitter</h4>    
        </div>

    <div>
     <form className="flex flex-col gap-4">
        <input type="text" placeholder='Name' />
        <input type="email" placeholder='Email' />  
        <input type="text" placeholder='Message' />
        <button className='bg-white text-black border-4 hover: rounded-full ransform transition duration-200 hover:scale-95' type='submit'>Submit</button>
     </form>


    </div>
 </div>
  



    </div>
  )
}

export default Contact;