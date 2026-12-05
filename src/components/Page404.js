import React, { Component } from "react";
import { useNavigate } from "react-router-dom";

function Page404() {
  const navigate = useNavigate();

  return (
    <div className="main-content">
      <div className="page-404">
        <h1>404</h1>
        <p>Page not found</p>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    </div>
  );
}

export default Page404;