import React, { useState, useRef, useEffect } from 'react';
import schoolImg from '../assets/school.jpg'
import collegeImg from '../assets/sangam.jpg'
import courseImg from '../assets/balaji.jpg'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAward } from '@fortawesome/free-solid-svg-icons'

function Education() {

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

  const educationData = [
    {
      img: schoolImg,
      title: "12th - Arts",
      name: "G.S.S. School Aama",
      duration: "2021 - 2022 | 68%"
    },
    {
      img: collegeImg,
      title: "BCA - Computer Science",
      name: "Sangam University Bhilwara",
      duration: "2022 - 2025 | 6.8 CGPA"
    },
    {
      img: courseImg,
      title: "MCA - Computer Science",
      name: "Shree Balaji College Jaipur",
      duration: "2025 - 2027 | 7.8 CGPA"
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full px-4 sm:px-6 md:px-20 py-12 border-t-2 border-gray-600"
    >

      <h2 className="flex justify-center items-center text-3xl font-bold mb-10">
        <FontAwesomeIcon icon={faAward} className="mr-3" />
        Education
      </h2>

      {educationData.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col sm:flex-row items-center gap-5 
          p-5 mb-6 rounded-xl border shadow-md
          transition-all duration-1000 transform
          ${isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}
        >

          <img
            src={item.img}
            alt={item.title}
            className="w-[200px] h-[120px] object-cover rounded-lg"
          />

          <div className="text-center sm:text-left space-y-2">
            <h3 className="text-xl font-semibold text-red-600">
              {item.title}
            </h3>
            <p className="text-gray-700">{item.name}</p>
            <p className="text-blue-600">{item.duration}</p>
          </div>

        </div>
      ))}

    </section>
  );
}

export default Education;