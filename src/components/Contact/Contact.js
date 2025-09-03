import React,{useEffect,useState} from 'react'
import './Contact.css'
const YOUR_PUBLIC_KEY = "T5mZ5CTGRCIPLuvDW";
const YOUR_SERVICE_ID= "service_frkv4qa"

// function Contact() {
//   return (
//     <div>
//         <h1>Contact Me</h1>
//         <div className='contact'>
//             <div className='items'>
//                 <label className='Name'> Name </label>
//                 <input className='name' placeholder='Enter your Name'></input>
//             </div>
//             <div className='items'>
//                 <label className='email'> Email Address </label>
//                 <input className='email' placeholder='enter your emailID'></input>
//             </div>
//             <div className='items'>
//                 <label className='message'> Send your Message </label>
//                 <input className='message' placeholder='Enter your message'></input>
//             </div>
//             <button type="submit">Send Message</button>
//         </div>
        
//     </div>

//   )
// }



const Contact = () => {
  // State to manage form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedback: '',
  });

  // State to handle the form submission status
  const [status, setStatus] = useState({
    submitting: false,
    message: '',
    success: false,
  });

  // This effect will load the EmailJS library from a CDN
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => {
      // Initialize EmailJS after the script has loaded
      if (window.emailjs) {
        // IMPORTANT: Replace this placeholder with your actual Public Key from EmailJS
        window.emailjs.init("YOUR_PUBLIC_KEY");
      }
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const { name, email, feedback } = formData;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email || !feedback) {
      setStatus({ submitting: false, message: 'Please fill in all fields.', success: false });
      return false;
    }
    if (!emailRegex.test(email)) {
      setStatus({ submitting: false, message: 'Please enter a valid email address.', success: false });
      return false;
    }
    return true;
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (status.submitting) return;

    if (!validateForm()) {
      return;
    }

    setStatus({ submitting: true, message: '', success: false });

    // IMPORTANT: Make sure your Service ID and Template ID match your EmailJS setup
    const serviceId = YOUR_SERVICE_ID; 
    const templateId = "template_h2x97yi"; 
    const publicKey = YOUR_PUBLIC_KEY;

    const templateParams = {
      from_name: `${formData.name} (${formData.email})`,
      to_name: "Recipient Name", // Replace with the name you want in the email
      feedback: formData.feedback,
    };

    try {
      const response = await window.emailjs.send(serviceId, templateId, templateParams, publicKey);
      console.log("SUCCESS!", response.status, response.text);
      setStatus({
        submitting: false,
        message: "Your message has successfully been sent!",
        success: true
      });
      setFormData({ name: "", email: "", feedback: "" });
    } catch (err) {
      console.error("FAILED...", err);
      setStatus({
        submitting: false,
        message: "Your message was not able to be sent. Please try again.",
        success: false
      });
    }
  };

  return (
    <>
      
      <div className="contact-container">
        <h1>Contact Me</h1>
        <form className="contact" onSubmit={sendMessage}>
          <div className='items'>
            <label className='Name' htmlFor="name"> Name </label>
            <textarea 
              className='name' 
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder='your name'
              required
              rows="1"
            />
          </div>
          <div className='items'>
            <label className='email' htmlFor="email"> Email Address </label>
            <textarea 
              className='email' 
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder='your email address'
              required
              rows="1"
            />
          </div>
          <div className='items'>
            <label className='message-label' htmlFor="feedback"> Send your Message </label>
            <textarea
              className='message-input'
              id="feedback"
              name="feedback"
              value={formData.feedback}
              onChange={handleChange}
              placeholder='what would you like to chat about?'
              rows="4"
              required
            ></textarea>
          </div>
          <button type="submit" disabled={status.submitting}>
            {status.submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
        {status.message && (
          <div className={`message-status ${status.success ? 'success' : 'error'}`}>
            {status.message}
          </div>
        )}
      </div>
    </>
  
    
  );
};




export default Contact;