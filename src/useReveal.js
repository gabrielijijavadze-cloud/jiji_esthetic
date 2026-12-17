import { useEffect, useRef, useState } from "react";

// ჰუკი სექციის ერთჯერადი გამოჩენისთვის, როცა მომხმარებელი მასთან ჩასქროლავს
export function useReveal() {
  const ref = useRef(null);

  // თუ ბრაუზერი არ უჭერს მხარს IntersectionObserver-ს ან ჩართულია შემცირებული მოძრაობა, თავიდანვე ვაჩენთ
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    if (!("IntersectionObserver" in window)) return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (visible) return;

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          // გამოჩენის შემდეგ ვთიშავთ დამკვირვებელს, რომ ანიმაცია მხოლოდ ერთხელ შესრულდეს
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [visible]);

  return { ref, visible };
}
