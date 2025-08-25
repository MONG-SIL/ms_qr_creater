import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";

const NavBar = styled.nav`
  display: flex;
  justify-content: center;
  gap: 32px;
  margin: 32px 0 24px 0;
`;

const NavItem = styled(NavLink)`
  color: #fff;
  background: #222;
  padding: 10px 24px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  transition: background 0.2s;
  &.active, &:hover {
    background: #61dafb;
    color: #222;
  }
`;

function Navigation() {
  return (
    <NavBar>
      <NavItem to="/wifi">Wi-Fi QR</NavItem>
      <NavItem to="/link">링크 QR</NavItem>
    </NavBar>
  );
}

export default Navigation;