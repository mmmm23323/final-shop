import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import styles from "./ScrollToTop.module.css";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  // Скролл наверх при смене страницы
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Показ кнопки "Наверх"
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={styles.btn}>
      ↑
    </button>
  );
}