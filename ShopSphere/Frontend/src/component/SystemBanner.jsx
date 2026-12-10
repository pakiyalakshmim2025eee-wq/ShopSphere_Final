
import { useEffect, useState } from "react";

function SystemBanner() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="system-banner">
      <div>
        <h3>ShopSphere</h3>
        <p>Smart Online Shopping & Order Management System</p>
      </div>

      <div className="system-info">
        <span className="system-status">
          ● Development Mode
        </span>

        <p>
          {currentTime.toLocaleDateString()}
        </p>

        <p>
          {currentTime.toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}

export default SystemBanner;
