
"use client";

export default function TrackedContactLink({
  href,
  clickType,
  contactValue,
  children,
  className,
}) {
  const trackClick = () => {
    let device = "Unknown";

    const ua = navigator.userAgent;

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
      clickType,
      contactValue,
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
        console.error("Contact tracking error:", error);
      });
    }
  };

  return (
    <a
      href={href}
      className={className}
      onClick={trackClick}
    >
      {children}
    </a>
  );
}
