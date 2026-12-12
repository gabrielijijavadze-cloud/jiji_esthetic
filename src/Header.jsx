import { useEffect, useRef, useState } from "react";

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
        <a href="#" className="logo">ჯიჯი ესთეტიკი</a>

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

        <nav id="main-nav" className={open ? "nav open" : "nav"}>
          <a href="#prices" onClick={close}>პროცედურები</a>
          <a href="#booking" onClick={close}>ჩაწერა</a>
          <a href="#how-it-works" onClick={close}>როგორ მუშაობს</a>
          <a href="#contact" onClick={close}>კონტაქტი</a>
        </nav>
      </div>
    </header>
  );
}
