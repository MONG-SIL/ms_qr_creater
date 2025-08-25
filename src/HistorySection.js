import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import styled from "styled-components";

const SectionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 32px 0;
`;

const HistoryBox = styled.div`
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.2);
  padding: 24px 18px;
  min-width: 320px;
`;

const Title = styled.h2`
  color: #222;
  margin-bottom: 16px;
  text-align: center;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const Item = styled.li`
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 16px;
`;

const QRBox = styled.div`
  background: #f9f9f9;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

function HistorySection({ type, history }) {
  return (
    <SectionWrapper>
      <HistoryBox>
        <Title>{type === "wifi" ? "Wi-Fi 생성 기록" : "링크 생성 기록"}</Title>
        {history.length === 0 && <p>생성된 기록이 없습니다.</p>}
        <List>
          {history.map((item, index) => (
            <Item key={index}>
              <div style={{ flex: 1 }}>
                <strong>{type === "wifi" ? "Wi-Fi" : "링크"}</strong>: {item}
              </div>
              <QRBox>
                <QRCodeCanvas value={item} size={80} />
              </QRBox>
            </Item>
          ))}
        </List>
      </HistoryBox>
    </SectionWrapper>
  );
}

export default HistorySection;