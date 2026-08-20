"use client";

import { useEffect, useState } from "react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function ApiDocsPage() {
  const [spec, setSpec] = useState(null);

  useEffect(() => {
    fetch("/api/docs/spec")
      .then((r) => r.json())
      .then(setSpec);
  }, []);

  return (
    <div className="swagger-wrapper">
      <style>{`
        .swagger-wrapper { min-height: 100vh; background: #0A0A0A; }
        .swagger-ui { background: #0A0A0A; color: #fff; }
        .swagger-ui .topbar { background: #0A0A0A; border-bottom: 2px solid #F5C518; }
        .swagger-ui .topbar .download-url-wrapper { display: none; }
        .swagger-ui .info .title { color: #F5C518 !important; }
        .swagger-ui .info { color: #ccc; }
        .swagger-ui .opblock-tag { color: #F5C518; border-bottom-color: #222; }
        .swagger-ui .opblock.opblock-post .opblock-summary-method { background: #F5C518; color: #000; }
        .swagger-ui .opblock.opblock-get .opblock-summary-method { background: #2d9c5c; }
        .swagger-ui .btn.execute { background: #F5C518; color: #000; border-color: #F5C518; font-weight: 700; }
        .swagger-ui .scheme-container { background: #111; }
        .swagger-ui section.models { background: #111; }
        .swagger-ui .model-box { background: #1a1a1a; }
      `}</style>
      {spec ? (
        <SwaggerUI spec={spec} />
      ) : (
        <div style={{ color: "#F5C518", padding: "40px", textAlign: "center", fontFamily: "monospace" }}>
          Loading API documentation...
        </div>
      )}
    </div>
  );
}
