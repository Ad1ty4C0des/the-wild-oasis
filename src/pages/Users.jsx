import SignupForm from "../features/authentication/SignupForm";
import Heading from "../ui/Heading";
import styled from "styled-components";

const PageHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
`;

const Subtitle = styled.p`
  font-size: var(--text-body);
  color: var(--color-text-secondary);
`;

function NewUsers() {
  return (
    <>
      <PageHeader>
        <Heading as="h1">Add a staff member</Heading>
        <Subtitle>Create a front desk login for someone on the team</Subtitle>
      </PageHeader>
      <SignupForm />
    </>
  );
}

export default NewUsers;
