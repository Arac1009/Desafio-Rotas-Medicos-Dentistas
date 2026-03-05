import "./footer.scss";
import Logo from "../../assets/Logo.png";
import { FaHeart, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__grid">

          
          <div className="site-footer__brand">
            <div className="site-footer__brandTop">
              <div className="logoIcon">
                <FaHeart />
              </div>
              <h3>Médicos & Dentistas</h3>
            </div>

            <p>
              Saúde e cuidado sem barreiras para toda comunidade.
            </p>
          </div>


          <div className="site-footer__col">
            <h4>Contato</h4>

            <ul>
              <li>
                <FaEnvelope />
                contato@medico-dentista.org
              </li>

              <li>
                <FaPhoneAlt />
                (11) 3000-0000
              </li>

              <li>
                <FaMapMarkerAlt />
                São Paulo, Brasil
              </li>
            </ul>
          </div>

          
          <div className="site-footer__col">
            <h4>Redes Sociais</h4>

            <ul className="links">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>LinkedIn</li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}