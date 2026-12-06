import UpdateSettingsForm from "../features/settings/UpdateSettingsForm";
import Heading from "../ui/Heading";
import styled from "styled-components";

const PageHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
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

function Settings() {
  return (
    <>
      <PageHeader>
        <HeaderLeft>
          <Heading as="h1">Settings</Heading>
          <Subtitle>Rules that apply to every new booking</Subtitle>
        </HeaderLeft>
      </PageHeader>
      <UpdateSettingsForm />
    </>
  );
}

export default Settings;
