import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import styled from "styled-components";
import { stagger } from "../styles/motion";
import AIChatButton from "../features/ai-chat/AIChatButton";
import VisitorBar from "./VisitorBar";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 24rem minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  height: 100vh;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Main = styled.main`
  background-color: var(--color-background-body);
  padding: 3.2rem 3.2rem 6.4rem;
  overflow: auto;

  @media (max-width: 900px) {
    padding: 2.4rem 1.6rem 4.8rem;
  }
`;

const Container = styled.div`
  max-width: 144rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;

  & > * {
    ${stagger({ step: 60, max: 4 })}
  }
`;

function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <StyledAppLayout>
      <Header toggleSidebar={() => setIsSidebarOpen((s) => !s)} />
      <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} />
      <Main>
        <VisitorBar />
        <Container key={pathname}>
          <Outlet />
        </Container>
      </Main>
      <AIChatButton />
    </StyledAppLayout>
  );
}

export default AppLayout;
