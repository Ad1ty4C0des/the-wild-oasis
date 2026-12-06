import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";
import { HiArrowRightOnRectangle, HiOutlineXMark } from "react-icons/hi2";
import { useLogout } from "../features/authentication/useLogout";
import UserAvatar from "../features/authentication/UserAvatar";
import SpinnerMini from "./SpinnerMini";
import ButtonIcon from "./ButtonIcon";

const StyledSidebar = styled.aside`
  background-color: var(--color-background-body);
  padding: 1.6rem 1.2rem;
  border-right: 1px solid var(--color-border);

  grid-row: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  overflow-y: auto;

  @media (max-width: 900px) {
    position: fixed;
    inset: 0 auto 0 0;
    width: 26rem;
    z-index: 999;
    box-shadow: var(--shadow-lg);
    transition: transform var(--dur-enter) var(--ease);
    transform: ${(props) => (props.isOpen ? "translateX(0)" : "translateX(-100%)")};
  }
`;

const Overlay = styled.div`
  display: none;
  @media (max-width: 900px) {
    display: ${(props) => (props.isOpen ? "block" : "none")};
    position: fixed;
    inset: 0;
    background-color: var(--backdrop-color);
    z-index: 998;
  }
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
`;

const CloseButton = styled.div`
  display: none;
  @media (max-width: 900px) {
    display: block;
  }
`;

const Footer = styled.div`
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 1.2rem 0.4rem 0 0.8rem;
  border-top: 1px solid var(--color-border);
`;

function Sidebar({ isOpen, closeSidebar }) {
  const { logout, isLoading } = useLogout();

  return (
    <>
      <Overlay isOpen={isOpen} onClick={closeSidebar} />
      <StyledSidebar isOpen={isOpen}>
        <HeaderRow>
          <Logo />
          <CloseButton>
            <ButtonIcon onClick={closeSidebar} aria-label="Close menu">
              <HiOutlineXMark />
            </ButtonIcon>
          </CloseButton>
        </HeaderRow>

        <MainNav closeSidebar={closeSidebar} />

        <Footer>
          <UserAvatar />
          <ButtonIcon
            onClick={logout}
            disabled={isLoading}
            aria-label="Log out"
            title="Log out"
          >
            {!isLoading ? <HiArrowRightOnRectangle /> : <SpinnerMini />}
          </ButtonIcon>
        </Footer>
      </StyledSidebar>
    </>
  );
}

export default Sidebar;
