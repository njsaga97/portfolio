import React from 'react';
import AboutMe from './AboutMe';
import Skillsection from './Skillsection';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';

const Me = () => {
  return (
    <>
      <div id="Me" className="ml-16 mt-15 p-1">
        <h2 className="text-xl">Hey! It's me</h2>
        <h1 className="text-6xl mt-5.5 text-white">Nitish Johri</h1>
        <h3 className="font-extrabold mt-3.5">I am a MERN stack developer</h3>
        <h3>Building scalable, real-world web applications.</h3>
        
        <div>
          <h3>Follow Me:
            <a href="https://linkedin.com/in/yourprofile" className="p-1 hover:text-blue-400 cursor-pointer">LinkedIn</a>
            <a href="https://github.com/yourusername" className="p-1 hover:text-blue-400 cursor-pointer">GitHub</a>
            <a href="https://twitter.com/yourusername" className="p-1 hover:text-blue-400 cursor-pointer">Twitter</a>
            <a href="https://instagram.com/yourusername" className="p-1 hover:text-blue-400 cursor-pointer">Instagram</a>
          </h3>
        </div>
        
        <div className="flex gap-4 mt-6 font-sans">
          <button className="text-xs px-9 py-4 rounded-3xl bg-gradient-to-r from-blue-400 to-blue-600 text-white font-bold shadow hover:from-blue-500 hover:to-blue-700 transition">
            E-Mail Me
          </button>
          <a 
            href="https://drive.google.com/file/d/1H2fSUoMnNqyTfthRLqgAunkSQcCgijQj/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs px-9 py-4 rounded-3xl bg-gradient-to-r from-blue-400 to-blue-600 text-white font-bold shadow hover:from-blue-500 hover:to-blue-700 transition inline-block text-center"
          >
            Resume
          </a>
        </div>
      </div>
    </>
  );
};

export default Me; 