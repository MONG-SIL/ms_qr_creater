import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import styled from "styled-components";

const PageWrapper = styled.div`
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

const PreviewBox = styled.div`
  margin-top: 20px;
  border: 1px solid #eee;
  background: #fafafa;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
`;

function LinkQRPage({ saveToHistory, linkHistory }) {
  const [link, setLink] = useState("");
  const [preview, setPreview] = useState(null);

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

  const fetchPreview = async () => {
    if (!link) return;
    try {
      const res = await fetch(
        `https://jsonlink.io/api/extract?url=${encodeURIComponent(link)}`
      );
      const data = await res.json();
      setPreview({
        title: data.title || "",
        description: data.description || "",
        image: data.images && data.images.length > 0 ? data.images[0] : null,
      });
    } catch (error) {
      setPreview(null);
    }
  };

  return (
    <PageWrapper>
      <ContentBox>
        <Title>링크 QR 생성</Title>
        <Input
          placeholder="URL 입력 (예: https://example.com)"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
        <Button onClick={fetchPreview}>미리보기</Button>
        <QRBox>
          <QRCodeCanvas
            id="link-qr"
            value={link || "https://example.com"}
            size={200}
          />
        </QRBox>
        <div>
          <Button onClick={() => downloadQR("link-qr", "link_qr")}>QR 다운로드</Button>
          <Button onClick={() => saveToHistory("link", link)}>저장</Button>
        </div>
        {preview && (
          <PreviewBox>
            {preview.image && (
              <img
                src={preview.image}
                alt="preview"
                style={{
                  maxWidth: "100%",
                  maxHeight: "150px",
                  marginBottom: "10px",
                  borderRadius: "8px"
                }}
              />
            )}
            <h3 style={{ margin: "5px 0" }}>{preview.title}</h3>
            <p style={{ margin: "5px 0" }}>{preview.description}</p>
          </PreviewBox>
        )}
      </ContentBox>
    </PageWrapper>
  );
}

export default LinkQRPage;