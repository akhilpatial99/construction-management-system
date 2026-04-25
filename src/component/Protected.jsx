import React, { useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function Protected({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");


  const alertShown = useRef(false);

  useEffect(() => {
    if (!isLoggedIn && !alertShown.current) {
      toast.warning("Please login first");
      alertShown.current = true; // mark as shown
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default Protected;
