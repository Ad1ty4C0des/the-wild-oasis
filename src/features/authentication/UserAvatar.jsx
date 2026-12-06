import styled from "styled-components";
import { useUser } from "./useUser";

const StyledUserAvatar = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  min-width: 0;
`;

const Avatar = styled.img`
  display: block;
  width: 3.2rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--color-border);
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const UserName = styled.span`
  font-weight: 500;
  font-size: var(--text-body);
  line-height: 1.3;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const UserRole = styled.span`
  font-size: var(--text-xs);
  line-height: 1.3;
  color: var(--color-text-muted);
`;

function UserAvatar() {
  const { user, isVisitor } = useUser();
  const { fullName, avatar } = user.user_metadata || {};

  return (
    <StyledUserAvatar>
      <Avatar src={avatar || "default-user.jpg"} alt="" />
      <UserInfo>
        <UserName>{isVisitor ? "Visitor" : fullName || user.email?.split("@")[0]}</UserName>
        <UserRole>{isVisitor ? "Read-only demo" : "Manager"}</UserRole>
      </UserInfo>
    </StyledUserAvatar>
  );
}

export default UserAvatar;
