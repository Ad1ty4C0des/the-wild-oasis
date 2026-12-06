import { createContext, useContext } from "react";
import styled from "styled-components";
import { rowIn, stagger } from "../styles/motion";

const StyledTable = styled.div`
  background-color: var(--color-background-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-container);
  overflow: hidden;
  font-size: var(--text-body);
  overflow-x: auto;
`;

const CommonRow = styled.header`
  display: grid;
  grid-template-columns: ${(props) => props.columns};
  column-gap: 2.4rem;
  align-items: center;
  transition: none;
  min-width: 80rem;
`;

const StyledHeader = styled(CommonRow)`
  height: 4rem;
  padding: 0 2.4rem;
  border-bottom: 1px solid var(--color-border);
  font-family: var(--font-ui);
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-text-muted);
`;

const StyledBody = styled.section`
  margin: 0;
`;

const StyledRow = styled(CommonRow)`
  min-height: 6.4rem;
  padding: 1.2rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-border);
  }

  &:hover {
    background-color: var(--color-grey-50);
  }

  transition: background-color var(--dur-fast) var(--ease);
  ${stagger({ step: 25, max: 12, anim: rowIn, dur: 240 })}
`;

const Footer = styled.footer`
  border-top: 1px solid var(--color-border);
  display: flex;
  justify-content: center;
  padding: 1.2rem;

  &:not(:has(*)) {
    display: none;
  }
`;

const Empty = styled.p`
  font-size: var(--text-body);
  text-align: center;
  margin: 4.8rem 2.4rem;
  color: var(--color-text-muted);
`;

const TableContext = createContext();

function Table({ columns, children }) {
  return (
    <TableContext.Provider value={{ columns }}>
      <StyledTable role="table">{children}</StyledTable>
    </TableContext.Provider>
  );
}

function Header({ children }) {
  const { columns } = useContext(TableContext);

  return (
    <StyledHeader role="row" columns={columns} as="header">
      {children}
    </StyledHeader>
  );
}

function Row({ children }) {
  const { columns } = useContext(TableContext);

  return (
    <StyledRow role="row" columns={columns}>
      {children}
    </StyledRow>
  );
}

function Body({ data, render }) {
  if (!data.length) return <Empty>Nothing here yet</Empty>;

  return <StyledBody>{data.map(render)}</StyledBody>;
}

Table.Header = Header;
Table.Row = Row;
Table.Body = Body;
Table.Footer = Footer;

export default Table;
