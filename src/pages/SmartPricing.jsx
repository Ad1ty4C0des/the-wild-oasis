import styled from "styled-components";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import SmartPricingTable from "../features/smart-pricing/SmartPricingTable";

const PageHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.6rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Subtitle = styled.p`
  font-size: var(--text-body);
  color: var(--color-text-secondary);
`;

function SmartPricing() {
  return (
    <>
      <PageHeader>
        <HeaderLeft>
          <Heading as="h1">Pricing</Heading>
          <Subtitle>
            Suggested nightly rates from past bookings, applied only when you approve them
          </Subtitle>
        </HeaderLeft>
      </PageHeader>

      <Row>
        <SmartPricingTable />
      </Row>
    </>
  );
}

export default SmartPricing;

