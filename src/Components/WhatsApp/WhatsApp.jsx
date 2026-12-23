// "use client";
// import React from 'react'
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
// import "./WhatsApp.css";

// function WhatsApp() {
//   return (
//     <div>
//         <a href="https://wa.me/+919416011100" target="_blank" rel="noopener noreferrer">
//       <button className="Whatsapp">
//               <FontAwesomeIcon icon={faWhatsapp} style={{ fontSize: "40px" }}/>
//             </button>
//     </a>
//     </div>
//   )
// }

// export default WhatsApp





"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import "./WhatsApp.css";

function WhatsApp() {
  const handleWhatsAppClick = () => {
    const ua = navigator.userAgent;

    let device = "Unknown";

    if (/tablet|ipad/i.test(ua)) {
      device = "Tablet";
    } else if (/mobile|android|iphone/i.test(ua)) {
      device = "Mobile";
    } else {
      device = "Desktop";
    }

    const trackingData = {
      pageUrl: window.location.href,
      pageTitle: document.title,
      clickType: "whatsapp",
      contactValue: "+91 9416011100",
      device,
      userAgent: ua,
    };

    const payload = new Blob(
      [JSON.stringify(trackingData)],
      { type: "application/json" }
    );

    const sent = navigator.sendBeacon(
      "/api/whatsapp-track",
      payload
    );

    if (!sent) {
      fetch("/api/whatsapp-track", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(trackingData),
        keepalive: true,
      }).catch((error) => {
        console.error("WhatsApp tracking error:", error);
      });
    }

    window.open(
      "https://wa.me/919416011100",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div>
      <button
        className="Whatsapp"
        onClick={handleWhatsAppClick}
        aria-label="Contact us on WhatsApp"
      >
        <FontAwesomeIcon
          icon={faWhatsapp}
          style={{ fontSize: "40px" }}
        />
      </button>
    </div>
  );
}

export default WhatsApp;
