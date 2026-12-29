export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-left">
          <span>
            <i className="fas fa-phone"></i> +91 9686005158
          </span>
          <span>
            <i className="fas fa-envelope"></i> dominicguzman688@gmail.com
          </span>
          <span>
            <i className="fas fa-map-marker-alt"></i> Mariashram, Badakabail,
            Bantwal
          </span>
        </div>
        <div className="top-bar-right">
          <a href="#" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" aria-label="YouTube">
            <i className="fab fa-youtube"></i>
          </a>
          <a href="#" aria-label="WhatsApp">
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
