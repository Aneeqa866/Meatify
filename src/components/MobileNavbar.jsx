import { useEffect, useState } from "react";
import "../styles/MobileNavbar.css";
import logo from "../assets/Asset 2@4x-8 1.png";
import { IoMdClose } from "react-icons/io";


const links = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "#whypearl", label: "Why Pearlmeat?" },
  { href: "#aboutus", label: "Any queries?" },
];


function MobileNavbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const toggle = () => setOpen((v) => !v);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);


  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <nav className="mnav">
        <div className="mnav-logo">
          <img src={logo} alt="Pearl Meat Logo" />
        </div>

        <button
          type="button"
          className={`mnav-burger ${open ? "is-open" : ""}`}
          onClick={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mnav-dropdown"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div
        className={`mnav-backdrop ${open ? "is-visible" : ""}`}
        onClick={close}
        aria-hidden="true"
      />


      <div
        id="mnav-dropdown"
        className={`mnav-dropdown ${open ? "is-open" : ""}`}
        role="menu"
        aria-hidden={!open}
      >
        <button onClick={close}
          style={{
            position: "absolute",
            top: 30,
            right: 30,
            color: "#fff",
            background: "none",
            border: "none",
            cursor: "pointer"
          }}>
          <IoMdClose size={50} />
        </button>
        <ul>
          {links.map((l) => (
            <li key={l.href} role="none">
              <a href={l.href} onClick={close} role="menuitem">
                {l.label}
              </a>
            </li>
          ))}
          <li role="none">
            <a href="#contactus" onClick={close} role="menuitem">
              <button type="button" className="mnav-cta">Let's connect</button>
            </a>
          </li>
        </ul>
      </div>
    </>

  );
}

export default MobileNavbar;
