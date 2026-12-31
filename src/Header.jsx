import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";
import { publicImage } from "./images.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef(null);

  function close() {
    setOpen(false);
  }

  // კლავიატურით Escape-ზე დაჭერისას მენიუს ვხურავთ და ფოკუსს ღილაკზე ვაბრუნებთ
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo" aria-label="ჯიჯი ესთეტიკი — მთავარი">
          <img src={publicImage("logo.jpg")} width="56" height="70" alt="" />
          <span>ჯიჯი ესთეტიკი</span>
        </a>

        <nav id="main-nav" className={open ? "nav open" : "nav"}>
          <a href="#prices" onClick={close}>ფასები</a>
          <a href="#booking" onClick={close}>ჩაწერა</a>
          <a href="#about" onClick={close}>სალონი</a>
          <a href="#gallery" onClick={close}>ფოტოები</a>
          <a href="#contact" onClick={close}>კონტაქტი</a>
        </nav>

        <div className="header-controls">
          <a className="header-booking" href="#booking">ჩაწერა</a>
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="main-nav"
          >
            {open ? "დახურვა" : "მენიუ"}
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
