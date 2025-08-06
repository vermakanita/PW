import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const Header = ({ title, showBackButton = true }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleGoBack = () => {
    const currentPath = location.pathname;

    if (currentPath.includes("/payment")) {
      const pathParts = currentPath.split("/");
      if (pathParts.length >= 4) {
        navigate(`/cart/${pathParts[2]}/${pathParts[3]}`);
      } else {
        navigate("/cart");
      }
    } else if (currentPath.includes("/cart")) {
      const pathParts = currentPath.split("/");
      if (pathParts[2] === "web-development") {
        navigate("/web-development");
      } else if (pathParts[2] === "programming-languages") {
        navigate("/programming-languages");
      } else {
        navigate("/");
      }
    } else if (
      currentPath === "/web-development" ||
      currentPath === "/programming-languages"
    ) {
      navigate("/");
    } else {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate("/");
      }
    }
  };

  const shouldShowBackButton = showBackButton && location.pathname !== "/";

  return (
    <header
      style={{
        width: "100%",
        background: "#ffffff",
        padding: "24px 0 16px",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px",
          position: "relative",
          textAlign: "center",
        }}
      >
        {shouldShowBackButton && (
          <button
            onClick={handleGoBack}
            style={{
              position: "absolute",
              left: "0px",
              top: "50%",
              transform: "translateY(-50%)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "#3b82f6",
              border: "1px solid #3b82f6",
              color: "white",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#2563eb";
              e.currentTarget.style.transform = "translateY(-50%) scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#3b82f6";
              e.currentTarget.style.transform = "translateY(-50%) scale(1)";
            }}
          >
            <FaArrowLeft style={{ fontSize: "14px" }} /> Back
          </button>
        )}

        <h1
          style={{
            fontSize: "22px",
            fontWeight: 700,
            color: "#1f2937",
            margin: 0,
          }}
        >
          {title}
        </h1>
      </div>
    </header>
  );
};

export default Header;
