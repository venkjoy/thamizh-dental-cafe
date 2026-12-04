
import { useEffect, useState } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1800);
    const removeTimer = setTimeout(() => setVisible(false), 2400);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`page-loader ${exiting ? "loader-exit" : ""}`}>
      <div className="loader-content">
        <div className="loader-logo-ring">
          <img
            src="/clinic-logo.png"
            alt="Dr. Thamizh's Dental & Cosmetic Cafe"
          />
        </div>

        <h2>A brighter smile begins here.</h2>

        <p>DR. THAMIZH'S DENTAL & COSMETIC CAFE</p>

        <div className="loader-progress">
          <span />
        </div>
      </div>
    </div>
  );
}
