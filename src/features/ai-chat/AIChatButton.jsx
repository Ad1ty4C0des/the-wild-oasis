import styled from "styled-components";
import { HiOutlineChatBubbleLeftRight, HiOutlineXMark } from "react-icons/hi2";
import { useState } from "react";
import AIChatWindow from "./AIChatWindow";

const FloatingButton = styled.button`
  position: fixed;
  bottom: 2.4rem;
  right: 2.4rem;
  z-index: 999;
  height: 4.4rem;
  padding: 0 1.8rem 0 1.4rem;
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border-emphasized);
  background-color: var(--color-background-surface);
  color: var(--color-text-primary);
  font-weight: 500;
  font-size: var(--text-body);
  box-shadow: var(--shadow-lg);
  transition: var(--transition-surface), transform var(--dur-fast) var(--ease);

  &:hover {
    background-color: var(--color-background-muted);
  }

  &:active {
    transform: scale(0.98);
  }

  & svg {
    width: 1.8rem;
    height: 1.8rem;
    stroke-width: 1.5;
    color: var(--color-accent);
  }
`;

function AIChatButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <FloatingButton
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
      >
        {isOpen ? <HiOutlineXMark /> : <HiOutlineChatBubbleLeftRight />}
        <span>{isOpen ? "Close" : "Ask"}</span>
      </FloatingButton>
      {isOpen && <AIChatWindow onClose={() => setIsOpen(false)} />}
    </>
  );
}

export default AIChatButton;
