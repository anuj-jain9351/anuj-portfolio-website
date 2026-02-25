import React, { useState, useRef, useEffect } from 'react';
import reactimg from '../assets/download.png'
import jsimg from '../assets/download1.png';
import htmlimg from '../assets/download2.png';
import tailwindimg from '../assets/download3.png';
import bootstrap from '../assets/download4.png';
import fontawesomeimg from '../assets/download5.png';
import netlifyimg from '../assets/download6.png';
import gitimg from '../assets/download8.png';
import materialimg from '../assets/images.png';
import githubimg from '../assets/github.jpg';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaptop } from '@fortawesome/free-solid-svg-icons';

function TextStack() {

  const [activeTab, setActiveTab] = useState("advance");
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

  const techData = {
    advance: [
      { name: "ReactJS", img: reactimg },
      { name: "JavaScript", img: jsimg },
      { name: "HTML5", img: htmlimg },
      { name: "Tailwind", img: tailwindimg },
      { name: "Bootstrap", img: bootstrap },
      { name: "Netlify", img: fontawesomeimg },
      { name: "GitHub", img: githubimg },
    ],
    familiar: [
      { name: "Netlify", img: netlifyimg },
      { name: "Git", img: gitimg },
      { name: "Material UI", img: materialimg }
    ]
  };

  return (
    <div className='flex justify-center items-center px-6 md:px-20'>

      <section ref={sectionRef} className="w-full py-16">

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          <span className='mr-2 text-blue-500'>
            <FontAwesomeIcon icon={faLaptop} />
          </span>
          Tech Stack
        </h2>

        {/* Tab Buttons */}
        <div className={`flex justify-center gap-4 mb-12 transform transition-all duration-1000 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}>
          {["advance", "familiar"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full border font-semibold transition-all duration-300
                ${
                  activeTab === tab
                    ? "bg-blue-500 text-white border-blue-500"
                    : "border-gray-400 hover:bg-blue-500 hover:text-white"
                }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Tech Cards */}
        <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 transform transition-all duration-1000 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}>

          {techData[activeTab].map((tech, index) => (
            <div
              key={index}
              className="border rounded-xl p-6  sm:pr-5 text-center shadow-md hover:shadow-xl hover:scale-105 transition duration-300"
            >
              <img
                src={tech.img}
                alt={tech.name}
                className="w-12 h-12 mx-auto mb-4 object-contain rounded-xl"
              />
              <p className="font-xl ">{tech.name}</p>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default TextStack;