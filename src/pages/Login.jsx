import React, { useRef } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage } from '@fortawesome/free-solid-svg-icons'

function Login() {

  const nameRef = useRef();
  const mailRef = useRef();
  const messageRef = useRef();

  const handleclick = (e) => {
    e.preventDefault();

    if (!nameRef.current.value) {
      alert("Enter User Name");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(mailRef.current.value)) {
      alert("Please Enter Valid Email");
      return;
    }

    if (!messageRef.current.value) {
      alert("Enter User Message");
      return;
    }

    const name = nameRef.current.value;
    const email = mailRef.current.value;
    const message = messageRef.current.value;

    // WhatsApp Message Format
    const text = `New Message From Portfolio:

Name: ${name}
Email: ${email}
Message: ${message}`;

    // 👇 Yaha apna number daalo
const whatsappURL =
  `https://api.whatsapp.com/send?phone=919351290213&text=${encodeURIComponent(text)}`;

   window.location.href = whatsappURL;

    alert(`Thank You ${name}`);

    nameRef.current.value = "";
    mailRef.current.value = "";
    messageRef.current.value = "";
  }

  return (
    <section className='flex flex-row justify-center items-center text-3xl font-bold border-t-2 border-gray-600'>
      <div className='text-3xl mt-5 font-bold'>
        <h1 className='flex justify-center items-center gap-2'>
          <FontAwesomeIcon icon={faMessage} />
          Drop A Message
        </h1>

        <div className='grid grid-rows-5 sm:w-full h-[300px] m-5 gap-5 font-normal'>
          <input
            ref={nameRef}
            type="text"
            placeholder='Enter Name'
            className='text-sm bg-black border-2 border-blue-400 text-white pl-2 outline-none rounded'
          />

          <input
            ref={mailRef}
            type="text"
            placeholder='Enter Email'
            className='text-sm bg-black border-2 border-blue-400 text-white pl-2 outline-none rounded'
          />

          <textarea
            ref={messageRef}
            placeholder='Write Your Message'
            className='pt-2 text-sm bg-black rounded text-white border-2 border-blue-400 h-[90px] pl-2'
          ></textarea>

          <button
            onClick={handleclick}
            className='bg-blue-600 rounded text-white mt-10 h-14 text-xl'
          >
            Send
          </button>
        </div>
      </div>
    </section>
  )
}

export default Login;