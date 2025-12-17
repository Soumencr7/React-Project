import PageBanner from "./components/PageBanner";
import BottomNavbar from "./components/BottomNavbar";
import "./Contact.css";
import Connect from "./Connect";

function Contact() {
  return (
    <div className="services-page">
      <PageBanner title="CONTACT US" />

      {/* ================= CONTACT LOCATION SECTION ================= */}
      <div className="contact-location-section">
        
        {/* LEFT SIDE – ADDRESS & EMAIL */}
        <div className="contact-left">
          <h2 className="contact-title">GET IN TOUCH</h2>

          <p className="contact-subtitle">
            Feel free to connect with us
          </p>

          {/* ADDRESS */}
          <a
            href="https://www.google.com/maps/place/Mayabious+Art/@28.5301988,77.2731138,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce18f2a1c706b:0x2d4748a6afaf1345!8m2!3d28.5301988!4d77.2731138!16s%2Fg%2F11ssnnzfgz?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-icon">📍</span>
            <p>
            MATRA AND MINDS PRIVATE LIMITED A-3, DDA Sheds Block A, 3rd Floor, Phase 2, Okhla Industrial Estate, New Delhi, South Delhi- 110020, Delhi
            </p>
          </a>

          {/* EMAIL */}
          <a href="mailto:info@matratech.in" className="contact-card">
            <span className="contact-icon">✉️</span>
            <p>info@matratech.in</p>
          </a>
        </div>

        {/* RIGHT SIDE – MAP */}
        <div className="contact-right">
          <iframe
            title="Mayabious Art Location"
            src="https://www.google.com/maps?q=28.5301988,77.2731138&z=17&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <BottomNavbar />
      <Connect />
    </div>
  );
}

export default Contact;
