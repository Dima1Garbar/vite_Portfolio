import { useState, useRef, useEffect } from "react";
import "../styles/menu.css";

function Menu({ onHome, onExplore, onProject, onContact }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleClick = (fn) => {
    fn();          
    setOpen(false); 
  };

  return (
    <div className="menu-wrapper" ref={menuRef}>
      <button
        className={`menu-btn ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>

      {open && (
        <ol className="dropdown">
          <li onClick={() => handleClick(onHome)}>Home</li>
          <li onClick={() => handleClick(onExplore)}>Explore Project</li>
          <li onClick={() => handleClick(onProject)}>Project Case Study</li>
          <li onClick={() => handleClick(onContact)}>Contact</li>
        </ol>
      )}
    </div>
  );
}

export default Menu;
