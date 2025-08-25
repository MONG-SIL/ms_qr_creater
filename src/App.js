import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./Navigation";
import WifiQRPage from "./WifiQRPage";
import LinkQRPage from "./LinkQRPage";
import HistorySection from "./HistorySection";
import styled from "styled-components";

const AppBackground = styled.div`
  background: #111;
  min-height: 100vh;
`;

function App() {
  const [wifiHistory, setWifiHistory] = useState([]);
  const [linkHistory, setLinkHistory] = useState([]);

  useEffect(() => {
    const storedWifiHistory = JSON.parse(localStorage.getItem("qr_wifi_history")) || [];
    const storedLinkHistory = JSON.parse(localStorage.getItem("qr_link_history")) || [];
    setWifiHistory(storedWifiHistory);
    setLinkHistory(storedLinkHistory);
  }, []);

  const saveToHistory = (type, value) => {
    if (!value) return;
    if (type === "wifi") {
      if (wifiHistory.includes(value)) {
        alert("이미 생성된 QR 코드입니다.");
        return;
      }
      const updatedWifiHistory = [value, ...wifiHistory];
      setWifiHistory(updatedWifiHistory);
      localStorage.setItem("qr_wifi_history", JSON.stringify(updatedWifiHistory));
    } else if (type === "link") {
      if (linkHistory.includes(value)) {
        alert("이미 생성된 QR 코드입니다.");
        return;
      }
      const updatedLinkHistory = [value, ...linkHistory];
      setLinkHistory(updatedLinkHistory);
      localStorage.setItem("qr_link_history", JSON.stringify(updatedLinkHistory));
    }
  };

  return (
    <Router>
      <AppBackground>
        <h1 style={{ color: "#fff", textAlign: "center" }}>QR 생성기</h1>
        <Navigation />
        <Routes>
          <Route
            path="/wifi"
            element={
              <>
                <WifiQRPage saveToHistory={saveToHistory} wifiHistory={wifiHistory} />
                <HistorySection type="wifi" history={wifiHistory} />
              </>
            }
          />
          <Route
            path="/link"
            element={
              <>
                <LinkQRPage saveToHistory={saveToHistory} linkHistory={linkHistory} />
                <HistorySection type="link" history={linkHistory} />
              </>
            }
          />
          <Route
            path="*"
            element={
              <>
                <WifiQRPage saveToHistory={saveToHistory} wifiHistory={wifiHistory} />
                <HistorySection type="wifi" history={wifiHistory} />
              </>
            }
          />
        </Routes>
      </AppBackground>
    </Router>
  );
}

export default App;

