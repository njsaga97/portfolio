import ecomm from '../assets/ecomm.jpg'
import Socialmedia from '../assets/Socialmedia.jpg'  
import TaskmanagementApp from '../assets/TaskmanagementApp.jpg'  
const Card = () => {
  return (
 <div className="flex gap-8"> 
   <div className='border border-transparent rounded-lg  shadow-md  transform transition duration-300 
    flex flex-col items-center hover:-translate-y-2 hover:shadow-2xl'>
     <img className='h-48 w-full p-0' src={ecomm} alt="Project Image" />
          <h2 className='font-bold text-xl p-3 font-sans'>E-Commerce </h2>

     <p className='p-3 text-xs font-sans text-center'>A full-featured e-commerce platform built using the MERN stack,
         providing a seamless shopping experience.</p>
     <a  className='p-6 pt-15'  href="#"> Explore </a>  
   </div>
   <div className='border border-transparent rounded-lg  shadow-md  transform transition duration-300 
    flex flex-col items-center hover:-translate-y-2 hover:shadow-2xl'>
     <img className='h-48 w-full' src={Socialmedia} alt="Project Image" />
         <h2 className='font-bold text-xl p-3 font-sans'> Social Media </h2>

     <p className='p-3 text-xs font-sans text-center '>A social media application with features like user
         authentication, posts, likes, comments, and follows.</p>
     <a  className='p-6 pt-15' href="#"> Explore </a>
   </div>
   <div className='border border-transparent rounded-lg  shadow-md  transform transition duration-300 
    flex flex-col items-center hover:-translate-y-2 hover:shadow-2xl'>
     <img className='h-48 w-full' src={TaskmanagementApp} alt="Project Image" />
          <h2 className='font-bold text-xl p-3'> Task Management App</h2>

     <p className='p-3 text-xs font-sans text-center'>A comprehensive task management and collaboration platform built using the MERN stack.</p>
     <a className='p-6 pt-15' href="#"> Explore </a>
   </div>
 </div>
  )
}

export default Card;