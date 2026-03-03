import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faTwitter, faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import profilePic from "../assets/3d.jpg";
import About from './About'
import TextStack from './TextStack';
import Projects from './Projects';
import Experience from './Experience';
import Login from './Login';
import Footer from '../components/Footer';
import Education from './Education';
function Home() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden">

      <section className="flex flex-col md:flex-row items-center justify-center px-4 sm:px-6 md:px-20 py-12 sm:py-16 gap-10">

        {/* LEFT CONTENT */}
        <div className="flex-1 text-center md:text-left space-y-5">

          <h2 className="text-base sm:text-lg text-gray-500">
            Hi There 👋
          </h2>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight break-words">
            I'm <span className="text-blue-500">Anuj Jain</span>
          </h1>

          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700">
            Full Stack Developer
          </h3>

          <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto md:mx-0">
            I build modern, responsive and scalable web applications using
            React, Node.js and MongoDB.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

            <a
              href="#contact"
              className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold text-sm sm:text-base hover:scale-105 transition"
            >
              Hire Me
            </a>

            <a
              href="https://drive.google.com/file/d/1letNa54-1IWRYmLTvETF4ZJGQav40e-q/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-blue-500 text-blue-500 px-6 py-2 rounded-lg font-semibold text-sm sm:text-base hover:bg-blue-500 hover:text-white transition"
            >
              Download CV
            </a>

          </div>

          {/* SOCIAL ICONS */}
         <div className="flex gap-5 justify-center md:justify-start pt-4">

  <a 
    href="https://www.instagram.com/aankirsharma/" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FontAwesomeIcon 
      icon={faInstagram} 
      className="text-xl sm:text-2xl hover:text-pink-500 transition cursor-pointer" 
    />
  </a>

  <a 
    href="https://twitter.com/aankirsharma" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FontAwesomeIcon 
      icon={faTwitter} 
      className="text-xl sm:text-2xl hover:text-blue-400 transition cursor-pointer" 
    />
  </a>

  <a 
    href="https://www.linkedin.com/in/anuj-jain-24766628a" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FontAwesomeIcon 
      icon={faLinkedin} 
      className="text-xl sm:text-2xl hover:text-blue-600 transition cursor-pointer" 
    />
  </a>

  <a 
    href="https://github.com/anuj-jain9351" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FontAwesomeIcon 
      icon={faGithub} 
      className="text-xl sm:text-2xl hover:text-black transition cursor-pointer" 
    />
  </a>

</div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center w-full">

          <img
            src={profilePic}
            alt="profile"
            className="w-[200px] sm:w-[250px] md:w-[400px] h-auto object-contain rounded-xl shadow-lg"
          />

        </div>

        

      </section>


      {/* Sections */}
      <div id="about" className='mt-20 px-6 md:px-20'>
        <About/>
      </div>  

      <div id="textStack" className='mt-20 px-6 md:px-20'>
        <TextStack/>
      </div>

      <div id="education" className='mt-20 px-6 md:px-20'>
        <Education/>
      </div>  

      <div id="experience" className='mt-20 px-6 md:px-20'>
        <Experience/>
      </div> 

      <div id="projects" className='mt-20 px-6 md:px-20'>
        <Projects/>
      </div> 

      <div id="login" className='mt-20 px-6 md:px-20'>
        <Login/>
      </div> 

      <div className='mt-20 px-6 md:px-20'>
        <Footer/>
      </div> 

    </div>
  );
}

export default Home;