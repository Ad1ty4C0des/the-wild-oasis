import styled from "styled-components";

const StyledLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0 0.8rem;
`;

/* A flat pine roofline: the cabin, in one stroke */
const Mark = styled.svg`
  width: 2.8rem;
  height: 2.8rem;
  flex-shrink: 0;
  color: var(--color-accent);
`;

const BrandName = styled.span`
  font-family: var(--font-display);
  font-size: 1.9rem;
  font-weight: 500;
  color: var(--color-text-primary);
  line-height: 1;
`;

function Logo() {
  return (
    <StyledLogo>
      <Mark viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="currentColor" />
        <path
          d="M7 19.5 14 8l7 11.5M10.5 19.5v-3.5h7v3.5"
          stroke="var(--color-on-accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Mark>
      <BrandName>The Wild Oasis</BrandName>
    </StyledLogo>
  );
}

export default Logo;
