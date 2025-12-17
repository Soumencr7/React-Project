function PageBanner({ title }) {
    return (
      <div className="services-banner">
        <img
          src="/matratechlogo.png"
          className="services-logo-left"
          alt="MatraTech"
        />
  
        <h1 className="services-title">{title}</h1>
  
        <a
          href="https://mayabious.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/mayabiouslogo.png"
            className="services-logo-right"
            alt="Mayabious"
          />
        </a>
      </div>
    );
  }
  
  export default PageBanner;
  