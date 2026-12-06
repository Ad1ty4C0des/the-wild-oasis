import { useSearchParams } from "react-router-dom";
import styled from "styled-components";

const StyledFilter = styled.div`
  position: relative;
  background-color: var(--color-background-muted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-element);
  padding: 0.2rem;
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
`;

/* The white highlight slides to the chosen option: every option is the same
   width, so moving it is one translateX of whole option widths */
const Highlight = styled.span`
  position: absolute;
  top: 0.2rem;
  bottom: 0.2rem;
  left: 0.2rem;
  width: calc((100% - 0.4rem) / ${(p) => p.$count});
  border-radius: 6px;
  background-color: var(--color-background-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  transform: translateX(${(p) => p.$index * 100}%);
  transition: transform 260ms var(--ease);
  pointer-events: none;
`;

const FilterButton = styled.button`
  position: relative;
  z-index: 1;
  height: 3rem;
  padding: 0 1.2rem;
  background-color: transparent;
  border: none;
  border-radius: 6px;
  font-family: var(--font-ui);
  font-weight: 500;
  font-size: var(--text-sm);
  white-space: nowrap;
  color: ${(p) => (p.active ? "var(--color-text-primary)" : "var(--color-text-secondary)")};
  transition: var(--transition-surface);

  &:hover:not(:disabled) {
    color: var(--color-text-primary);
  }
`;

function Filter({ filterField, options }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilter = searchParams.get(filterField) || options.at(0).value;

  function handleClick(value) {
    searchParams.set(filterField, value);
    if (searchParams.get("page")) searchParams.set("page", 1); //Gemini update
    setSearchParams(searchParams);
  }

  return (
    <StyledFilter>
      <Highlight
        aria-hidden="true"
        $count={options.length}
        $index={Math.max(0, options.findIndex((o) => o.value === currentFilter))}
      />
      {options.map((option) => (
        <FilterButton
          key={option.value}
          active={option.value === currentFilter}
          aria-pressed={option.value === currentFilter}
          onClick={() => handleClick(option.value)}
        >
          {option.label}
        </FilterButton>
      ))}
    </StyledFilter>
  );
}

export default Filter;
