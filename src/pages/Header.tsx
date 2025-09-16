import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <ul className="menu">
          <li className="menu-item">
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              Bosh sahifa
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/math" className={({ isActive }) => (isActive ? "active" : "")}>
              Matematika
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/physics" className={({ isActive }) => (isActive ? "active" : "")}>
              Fizika
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/biology" className={({ isActive }) => (isActive ? "active" : "")}>
              Biologiya
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/chemistry" className={({ isActive }) => (isActive ? "active" : "")}>
              Kimyo
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/astronomy" className={({ isActive }) => (isActive ? "active" : "")}>
              Astronomiya Geografiya
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/history" className={({ isActive }) => (isActive ? "active" : "")}>
              Tarix
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/literature" className={({ isActive }) => (isActive ? "active" : "")}>
              Ona tili Adabiyot
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/languages" className={({ isActive }) => (isActive ? "active" : "")}>
              Chet tillar
            </NavLink>
          </li>
          <li className="menu-item">
            <NavLink to="/biz" className={({ isActive }) => (isActive ? "active" : "")}>
              Biz haqimizda
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
