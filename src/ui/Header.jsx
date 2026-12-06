import styled from "styled-components";
import { format } from "date-fns";
import HeaderMenu from "./HeaderMenu";
import { HiOutlineBars3 } from "react-icons/hi2";
import ButtonIcon from "./ButtonIcon";

const StyledHeader = styled.header`
  height: 5.6rem;
  padding: 0 3.2rem;
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-background-body);

  display: flex;
  gap: 1.6rem;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 900px) {
    padding: 0 1.6rem;
  }
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const MobileMenuButton = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: block;
  }
`;

/* The front desk always knows what day it is */
const Today = styled.p`
  font-size: var(--text-body);
  color: var(--color-text-secondary);

  & strong {
    font-weight: 500;
    color: var(--color-text-primary);
  }
`;

function Header({ toggleSidebar }) {
  const now = new Date();
  return (
    <StyledHeader>
      <Left>
        <MobileMenuButton>
          <ButtonIcon onClick={toggleSidebar} aria-label="Open menu">
            <HiOutlineBars3 />
          </ButtonIcon>
        </MobileMenuButton>
        <Today>
          <strong>{format(now, "EEEE")}</strong> {format(now, "d MMMM yyyy")}
        </Today>
      </Left>
      <HeaderMenu />
    </StyledHeader>
  );
}

export default Header;
