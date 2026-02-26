import { NavLink } from "react-router";
import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "navlink navlink--active" : "navlink"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/idea-board"
          className={({ isActive }) =>
            isActive ? "navlink navlink--active" : "navlink"
          }
        >
          Idea Board
        </NavLink>

        <NavLink
          to="/grocery-list"
          className={({ isActive }) =>
            isActive ? "navlink navlink--active" : "navlink"
          }
        >
          Grocery List
        </NavLink>

        <NavLink
          to="/guest-list"
          className={({ isActive }) =>
            isActive ? "navlink navlink--active" : "navlink"
          }
        >
          Guest List
        </NavLink>
        <NavLink
          to="/color-palette"
          className={({ isActive }) =>
            isActive ? "navlink navlink--active" : "navlink"
          }
        >
          Colour Palette
        </NavLink>
        <NavLink
          to="/reading-que"
          className={({ isActive }) =>
            isActive ? "navlink navlink--active" : "navlink"
          }
        >
          Reading Que
        </NavLink>
      </div>
    </nav>
  );
}
