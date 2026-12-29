import { schoolInfo } from "@/data/schoolContent";

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-left">
          <span>
            <i className="fas fa-phone"></i> {schoolInfo.phone}
          </span>
          <span>
            <i className="fas fa-envelope"></i> {schoolInfo.email}
          </span>
          <span>
            <i className="fas fa-map-marker-alt"></i> {schoolInfo.shortAddress}
          </span>
        </div>
        <div className="top-bar-right">
          <a
            href={schoolInfo.social.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <i className="fab fa-facebook-f"></i>
          </a>
          <a
            href={schoolInfo.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href={schoolInfo.social.youtube}
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <i className="fab fa-youtube"></i>
          </a>
          <a
            href={schoolInfo.social.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
