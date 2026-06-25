import React from 'react';
import { Link } from 'react-scroll';
const Navbar = () => {
  return (
    <div className="flex items-center justify-between m-3 py-2.5 px-2.5">
      <a className="font-bold">Portfolio</a>
      <div className="flex p-2 gap-11">
        <Link to="Me" spy={true} smooth={true} offset={50} duration={500} >Home</Link>
        <Link to="AboutMe" spy={true} smooth={true} offset={50} duration={500} >About Me</Link>
        <Link to="Skillsection" spy={true} smooth={true} offset={50} duration={500} >Skills</Link>
        <Link to="Projects" spy={true} smooth={true} offset={50} duration={500} >Projects</Link>
        <Link to="Contact" spy={true} smooth={true} offset={50} duration={500}  >Contact Me</Link>
      </div>
    </div>
  );
}

export default Navbar;