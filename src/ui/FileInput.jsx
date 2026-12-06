import styled from "styled-components";

const FileInput = styled.input.attrs({ type: "file" })`
  font-family: var(--font-ui);
  font-size: 1.4rem;
  border-radius: var(--border-radius-sm);

  &::file-selector-button {
    font: inherit;
    font-weight: 500;
    padding: 0.8rem 1.2rem;
    margin-right: 1.2rem;
    border-radius: var(--border-radius-sm);
    border: none;
    color: var(--color-background-surface);
    background-color: var(--color-brand-600);
    cursor: pointer;
    transition: var(--transition-surface);

    &:hover {
      background-color: var(--color-brand-700);
    }
  }
`;

export default FileInput;
