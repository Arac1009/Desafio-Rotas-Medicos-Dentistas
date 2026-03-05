import { Link } from "react-router-dom";
import Logo from "../../assets/Logo.png";
import S from "./header.module.scss";

export default function Header() {
  return (
    <header className={S.header}>
      <div className={S.logo}>
        <img src={Logo} alt="logo do site, coração verde" />
        <h2>Médicos & Dentistas</h2>
      </div>

      <nav className={S.nav}>
        <Link className={S.home} to="/">Home</Link>

        <Link className={S.voluntario} to="/sejaVoluntario">
          Seja Voluntário
        </Link>
      </nav>
    </header>
  );
}