import PageBanner from "./components/PageBanner";
import BottomNavbar from "./components/BottomNavbar";
import "./Clients.css";
import Connect from "./Connect";

// Client logos (public folder)
const clientLogos = [
  "Unitech.png",
  "tata.png",
  "tatahousing.png",
  "jusko.png",
  "sapoorji.png",
  "Manyavar.png",
  "AdityaBirla.png",
  "Shiram.png",
  "ongc.png",
  "prestigegroup.png",
  "gulshan.png",
  "sb.png",
  "rsp.png",
  "uni.png",
  "sugam.png",
  "srijan.png",
  "spenta.png",
  "sid.png",
  "sig.png",
  "vin.png",
  "rah.png",
  "ph.png",
  "purti.png",
  "ram.png"
];

function Clients() {
  return (
    <div className="services-page">
      <PageBanner title="CLIENTS" />

      {/* CLIENT LOGOS ONLY */}
      <div className="client-section">
        <div className="client-grid">
          {clientLogos.map((logo, index) => (
            <div key={index} className="client-card">
              <img
                src={`/${logo}`}
                alt={logo.replace(".png", "")}
                className="client-logo"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/150x50/333/fff?text=LOGO";
                  e.target.style.padding = "10px";
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <BottomNavbar />
      <Connect />
    </div>
  );
}

export default Clients;
