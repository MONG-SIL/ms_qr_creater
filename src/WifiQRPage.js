import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import styled from "styled-components";

const PageWrapper = styled.div`
  background: #111;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ContentBox = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.3);
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 320px;
`;

const Title = styled.h2`
  color: #222;
  margin-bottom: 24px;
`;

const Input = styled.input`
  margin: 8px 0;
  padding: 8px;
  width: 100%;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const Select = styled.select`
  margin: 8px 0;
  padding: 8px;
  width: 100%;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const QRBox = styled.div`
  background: #f9f9f9;
  border-radius: 12px;
  padding: 24px;
  margin: 20px 0;
  box-shadow: 0 2px 12px rgba(0,0,0,0.12);
`;

const Button = styled.button`
  margin: 8px 8px 0 0;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: #222;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
  &:hover {
    background: #444;
  }
`;

function WifiQRPage({ saveToHistory, wifiHistory }) {
  const [wifiSSID, setWifiSSID] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiType, setWifiType] = useState("WPA");

  const wifiQR = `WIFI:T:${wifiType};S:${wifiSSID};P:${wifiPassword};;`;

  const downloadQR = (id, filename) => {
    const canvas = document.getElementById(id);
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `${filename}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <PageWrapper>
      <ContentBox>
        <Title>Wi-Fi QR 생성</Title>
        <Input
          placeholder="Wi-Fi 이름 (SSID)"
          value={wifiSSID}
          onChange={(e) => setWifiSSID(e.target.value)}
        />
        <Input
          placeholder="비밀번호"
          value={wifiPassword}
          onChange={(e) => setWifiPassword(e.target.value)}
        />
        <Select
          value={wifiType}
          onChange={(e) => setWifiType(e.target.value)}
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">암호 없음</option>
        </Select>
        <QRBox>
          <QRCodeCanvas id="wifi-qr" value={wifiQR} size={200} />
        </QRBox>
        <div>
          <Button onClick={() => downloadQR("wifi-qr", "wifi_qr")}>QR 다운로드</Button>
          <Button onClick={() => saveToHistory("wifi", wifiQR)}>저장</Button>
        </div>
      </ContentBox>
    </PageWrapper>
  );
}

export default WifiQRPage;