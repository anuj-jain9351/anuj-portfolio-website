import React, { useRef, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { AiOutlineShopping } from "react-icons/ai";

function Experience() {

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

  // ✅ Single Array
  const experienceData = [
    {
      company: "Graas Solution Pvt. Ltd.",
      role: "MERN Stack Intern",
      location: "Jaipur, India",
      duration: "June 2024 - July 2024"
    },
    {
      company: "Technoloji Pvt Ltd",
      role: "React JS Intern",
      location: "Bhilwara, Rajasthan",
      duration: "December 2025 - March 2026"
    }
  ];

  return (
    <div className="flex justify-center items-center px-6 md:px-20">

      <section
        ref={sectionRef}
        className="w-full py-16 border-t border-gray-300 dark:border-gray-700"
      >

        {/* Heading */}
        <h2 className="flex justify-center items-center gap-3 text-2xl md:text-3xl font-bold mb-12">
          <AiOutlineShopping className="text-blue-500" />
          Experience
        </h2>

        {/* Cards */}
        <div className="space-y-8">

          {experienceData.map((item, index) => (
            <div
              key={index}
              className={`w-full flex flex-col md:flex-row justify-between items-center
              border rounded-xl p-6 shadow-md hover:shadow-2xl
              transition-all duration-700
              ${isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"}`}
            >

              {/* Left Side */}
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-red-500">
                  {item.company}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  {item.role}
                </p>
              </div>

              {/* Right Side */}
              <div className="text-center md:text-right mt-4 md:mt-0">
                <p className="flex items-center justify-center md:justify-end gap-2 text-blue-500 font-semibold">
                  <FontAwesomeIcon icon={faCheck} />
                  {item.location}
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.duration}
                </p>
              </div>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Experience;