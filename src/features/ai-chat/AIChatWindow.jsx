import styled, { keyframes } from "styled-components";
import {
  HiOutlineXMark,
  HiOutlinePaperAirplane,
} from "react-icons/hi2";
import { useState, useRef, useEffect } from "react";
import { sendChatMessage } from "../../services/apiChat";
import { fadeRise } from "../../styles/motion";

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ChatContainer = styled.div`
  position: fixed;
  bottom: 8.4rem;
  right: 2.4rem;
  width: 42rem;
  max-height: 58rem;
  background: var(--color-background-surface);
  border-radius: var(--radius-page);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--color-border-control);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  animation: ${slideUp} var(--dur-enter) var(--ease);
  overflow: hidden;

  @media (max-width: 600px) {
    width: calc(100vw - 3.2rem);
    right: 1.6rem;
    bottom: 8.8rem;
    max-height: 75vh;
  }
`;

const ChatHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 5.6rem;
  padding: 0 1.2rem 0 2rem;
  border-bottom: 1px solid var(--color-border);

  & h3 {
    font-size: var(--text-md);
    font-weight: 500;
    color: var(--color-text-primary);
  }
`;

const CloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.2rem;
  height: 3.2rem;
  background: none;
  border: none;
  border-radius: var(--radius-element);
  color: var(--color-text-secondary);
  transition: var(--transition-surface);

  &:hover {
    background: var(--color-background-muted);
    color: var(--color-text-primary);
  }
  & svg {
    width: 1.8rem;
    height: 1.8rem;
  }
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  min-height: 30rem;
  max-height: 38rem;

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: var(--color-grey-300);
    border-radius: 3px;
  }
`;

const Message = styled.div`
  padding: 1rem 1.4rem;
  border-radius: var(--radius-container);
  font-size: var(--text-body);
  line-height: 1.6;
  max-width: 85%;
  white-space: pre-wrap;
  word-wrap: break-word;
  animation: ${fadeRise} var(--dur-enter) var(--ease) both;

  ${(props) =>
    props.$isUser
      ? `
    align-self: flex-end;
    background: var(--color-accent);
    color: var(--color-on-accent);
    border-bottom-right-radius: 4px;
  `
      : `
    align-self: flex-start;
    background: var(--color-background-muted);
    color: var(--color-text-primary);
    border-bottom-left-radius: 4px;
  `}
`;

const dotBounce = keyframes`
  0%, 80%, 100% { opacity: 0.3; }
  40% { opacity: 1; }
`;

const TypingDots = styled.div`
  display: flex;
  gap: 5px;
  padding: 1.2rem 1.6rem;
  align-self: flex-start;
  background: var(--color-background-muted);
  border-radius: var(--radius-container);

  & span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-text-secondary);
    animation: ${dotBounce} 1.2s infinite ease-in-out;
  }
  & span:nth-child(2) {
    animation-delay: 0.15s;
  }
  & span:nth-child(3) {
    animation-delay: 0.3s;
  }
`;

const InputArea = styled.form`
  display: flex;
  gap: 0.8rem;
  padding: 1.2rem 1.6rem;
  border-top: 1px solid var(--color-border);
`;

const ChatInput = styled.input`
  flex: 1;
  height: var(--size-element-md);
  padding: 0 1.2rem;
  border: 1px solid var(--color-border-control);
  border-radius: var(--radius-element);
  background: var(--color-background-surface);
  color: var(--color-text-primary);
  font-size: var(--text-body);
  font-family: inherit;
  transition: var(--transition-surface);

  &:focus-visible {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-brand-100);
  }
  &::placeholder {
    color: var(--color-text-muted);
  }
`;

const SendButton = styled.button`
  background: var(--color-accent);
  color: var(--color-on-accent);
  border: none;
  border-radius: var(--radius-element);
  width: var(--size-element-md);
  height: var(--size-element-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-surface), transform var(--dur-fast) var(--ease);

  &:hover:not(:disabled) {
    background: var(--color-accent-hover);
  }
  &:active:not(:disabled) {
    transform: scale(0.96);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  & svg {
    width: 1.8rem;
    height: 1.8rem;
  }
`;

const WelcomeMessage = styled.div`
  padding: 0.8rem 0.4rem;
  color: var(--color-text-secondary);

  & h4 {
    font-size: var(--text-md);
    font-weight: 500;
    color: var(--color-text-primary);
    margin-bottom: 0.4rem;
  }
  & p {
    font-size: var(--text-body);
  }
`;

const SuggestionChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.6rem;
`;

const Chip = styled.button`
  background: var(--color-background-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-control);
  border-radius: var(--radius-element);
  height: 3.2rem;
  padding: 0 1.2rem;
  font-size: var(--text-sm);
  font-family: inherit;
  transition: var(--transition-surface);

  &:hover {
    background: var(--color-background-muted);
  }
`;

const SUGGESTIONS = [
  "Who's checking in today?",
  "What's our current occupancy rate?",
  "Which cabin costs the most?",
  "Any unconfirmed bookings?",
];

function AIChatWindow({ onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function handleSend(e, prefillText = null) {
    if (e) e.preventDefault();
    const text = prefillText || input.trim();
    if (!text || isLoading) return;

    const userMsg = { role: "user", text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.role, text: m.text }));
      const response = await sendChatMessage(text, history);
      setMessages((prev) => [...prev, { role: "assistant", text: response }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "I'm having trouble retrieving hotel records right now. Please try again shortly.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ChatContainer>
      <ChatHeader>
        <h3>Front desk assistant</h3>
        <CloseButton onClick={onClose} aria-label="Close assistant">
          <HiOutlineXMark />
        </CloseButton>
      </ChatHeader>

      <MessagesContainer>
        {messages.length === 0 && (
          <WelcomeMessage>
            <h4>Ask about today</h4>
            <p>Answers come from live bookings, cabins and guests.</p>
            <SuggestionChips>
              {SUGGESTIONS.map((s) => (
                <Chip key={s} type="button" onClick={(e) => handleSend(e, s)}>
                  {s}
                </Chip>
              ))}
            </SuggestionChips>
          </WelcomeMessage>
        )}

        {messages.map((msg, i) => (
          <Message key={i} $isUser={msg.role === "user"}>
            {msg.text}
          </Message>
        ))}

        {isLoading && (
          <TypingDots>
            <span />
            <span />
            <span />
          </TypingDots>
        )}

        <div ref={messagesEndRef} />
      </MessagesContainer>

      <InputArea onSubmit={handleSend}>
        <ChatInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question"
          disabled={isLoading}
        />
        <SendButton type="submit" disabled={!input.trim() || isLoading} aria-label="Send">
          <HiOutlinePaperAirplane />
        </SendButton>
      </InputArea>
    </ChatContainer>
  );
}

export default AIChatWindow;

