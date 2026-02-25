import React, { useEffect, useRef, useState } from 'react';
import pic from '../assets/pic.jpeg'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLocationDot, faThumbtack, faTrophy } from '@fortawesome/free-solid-svg-icons';

function About() {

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

  return (
    <section
      ref={sectionRef}
      className="p-10 w-full border-t border-gray-600 overflow-hidden transition-all duration-500"
    >
      {/* Heading */}
      <h2 className="flex justify-center items-center text-3xl font-bold mb-10">
        <FontAwesomeIcon icon={faUser} className="mr-2" />
        About Me
      </h2>

      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div
          className={`flex justify-center transform transition-all duration-1000 ${
            isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
          }`}
        ><img
  className="h-[250px] sm:h-[300px] md:h-[400px] w-auto rounded-xl shadow-lg"
  src={pic}
  alt="profile"
/>
        </div>

        {/* RIGHT CONTENT */}
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          }`}
        >

          <h3 className="font-bold text-blue-500 text-3xl mb-2">
            Anuj Jain
          </h3>

          <p className="text-red-400 text-xl mb-6">
            Full Stack Web Developer
          </p>

          {/* INFO BOXES */}
          <div className="grid sm:grid-cols-2 gap-6 mb-8">

            <div className="border rounded-lg p-4 text-center hover:scale-105 transition">
              <p className="font-semibold">
                Location <FontAwesomeIcon icon={faLocationDot} className="ml-2"/>
              </p>
              <p>Bhilwara, Rajasthan, India</p>
            </div>

            <div className="border rounded-lg p-4 text-center hover:scale-105 transition">
              <p className="font-semibold">
                Age <FontAwesomeIcon icon={faUser} className="ml-2"/>
              </p>
              <p>20</p>
            </div>

            <div className="border rounded-lg p-4 text-center hover:scale-105 transition">
              <p className="font-semibold">
                Experience <FontAwesomeIcon icon={faThumbtack} className="ml-2"/>
              </p>
              <p>1 Year</p>
            </div>

            <div className="border rounded-lg p-4 text-center hover:scale-105 transition">
              <p className="font-semibold">
                Projects <FontAwesomeIcon icon={faTrophy} className="ml-2"/>
              </p>
              <p>4+</p>
            </div>

          </div>

          {/* Description */}
          <p className="leading-relaxed">
            Passionate ReactJS Developer with strong knowledge of modern frontend 
            development. I enjoy building clean, responsive, and interactive web 
            applications using React, Tailwind CSS, and modern JavaScript.
          </p>

        </div>
      </div>
    </section>
  );
}

export default About;