import styled from "styled-components";

const SidebarAside = styled.aside`
  width: 250px;
  height: 100vh;
  position: sticky;
  top: 0;
  background-color: ${({ theme }) => theme.colors.sidebarBackground};
  color: ${({ theme }) => theme.colors.sidebarTextActive};
  padding: 24px;
  box-sizing: border-box;
`;

const SidebarLogo = styled.h1`
  margin-bottom: 40px;
`;

const SidebarNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 12px;
  a {
    color: ${({ theme }) => theme.colors.sidebarText};
    text-decoration: none;
    padding: 12px;
    border-radius: ${({ theme }) => theme.radii.medium};
    transition: 0.2s;
  }

  a:hover {
    background-color: ${({ theme }) => theme.colors.sidebarHover};
    color: ${({ theme }) => theme.colors.sidebarTextActive};
  }

  a:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusOnDark};
    outline-offset: 2px;
  }
`;

function Sidebar() {
  return (
    <SidebarAside>
      <SidebarLogo>Book Tracker</SidebarLogo>

      <SidebarNav>
        <a href="#">Goals</a>
        <a href="#">Statistics</a>
        <a href="#">Search</a>
        <a href="#">Profile</a>
      </SidebarNav>
    </SidebarAside>
  );
}

export default Sidebar;
