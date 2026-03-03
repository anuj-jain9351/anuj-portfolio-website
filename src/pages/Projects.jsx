import React, { useState, useRef, useEffect } from 'react';
import bg from '../assets/e-commerce.png';
import food from '../assets/food.png';
import car from '../assets/threeD.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {  faGithub } from '@fortawesome/free-brands-svg-icons';
import {faAnchor} from '@fortawesome/free-solid-svg-icons'
import { RiProjectorFill } from "react-icons/ri";
function Projects() {

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    { img: car,
      title: "eco-style-shop",
      live:"https://eco-style-shop.netlify.app/",
      github:"https://github.com/anuj-jain9351/eco-style-shop-in-react"  
    },
    { img: food, 
      title: "Food Website",
      live:"https://food-website-zomato.netlify.app/",
      github:"https://github.com/anuj-jain9351" 
     },
    { img: bg, 
      title: "Portfolio website", 
      live:"https://stirring-manatee-f6fecf.netlify.app/",
      github:"https://github.com/anuj-jain9351" 
    }
  ];

  



  return (
    <section
      ref={sectionRef}
      className="flex flex-col justify-center  items-center text-3xl font-bold border-t border-gray-600 overflow-hidden py-10"
    >

      <h1 className="mb-16 flex gap-2">< RiProjectorFill className='mt-1' /> Projects</h1>

      <div className={`sm:w-full grid md:grid-cols-3 gap-10 transform transition-all duration-1000 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-20 opacity-0"
      }`}>

        {projects.map((project, index) => (

          <div key={index} className="w-[350px]">

            {/* CARD */}
            <div className="relative h-[300px] rounded overflow-hidden group shadow-lg">

              {/* Background Image */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${project.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              {/* Overlay */}
              <div className="absolute  bottom-0 left-0 w-full bg-red-600 bg-opacity-90 
                              h-[30px] group-hover:h-[120px] 
                              transition-all duration-500 
                              flex flex-col items-center justify-center">
                                

                <h2 className=" text-xl font-semibold text-center px-4 pt-[50px]">
                  {project.title}
                </h2>
                <div className=' bottom-0      bg-opacity-90 
                              h-[px] group-hover:h-[120px] 
                              transition-all duration-500 
                              flex flex-row gap-14 items-center justify-center'>
              
          <a 
            className="h-2 w-5 mb-10  ml-5"
            href={project.live} 
            target='_blank'
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faAnchor}className=" rounded-3xl" />
            
          </a>

          <a 
            className="h-2 w-5 mb-10  ml-5"
            href={project.github} 
            target='_blank'
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faGithub} className=" rounded-3xl" />
          </a>
              
</div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;



