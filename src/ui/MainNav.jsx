import { NavLink } from "react-router-dom";
import styled from "styled-components";
import {
  HiOutlineCalendarDays,
  HiOutlineCog6Tooth,
  HiOutlineHome,
  HiOutlineHomeModern,
  HiOutlineTag,
  HiOutlineUsers,
} from "react-icons/hi2";

const NavGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  & + & {
    margin-top: 2.4rem;
  }
`;

const GroupLabel = styled.p`
  padding: 0 1.2rem;
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-text-muted);
`;

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1rem;
    height: 3.6rem;
    padding: 0 1.2rem;
    border-radius: var(--radius-element);
    border: 1px solid transparent;

    color: var(--color-text-secondary);
    font-size: var(--text-body);
    font-weight: 500;
    transition: var(--transition-surface);
  }

  &:hover {
    color: var(--color-text-primary);
    background-color: var(--color-background-muted);
  }

  &.active:link,
  &.active:visited {
    color: var(--color-text-primary);
    background-color: var(--color-background-surface);
    border-color: var(--color-border);
    box-shadow: var(--shadow-sm);
  }

  & svg {
    width: 1.8rem;
    height: 1.8rem;
    flex-shrink: 0;
    stroke-width: 1.5;
    color: var(--color-text-muted);
    transition: var(--transition-surface);
  }

  &.active svg {
    color: var(--color-accent);
  }
`;

const GROUPS = [
  {
    label: "Front desk",
    items: [
      { to: "/dashboard", icon: HiOutlineHome, label: "Today" },
      { to: "/bookings", icon: HiOutlineCalendarDays, label: "Bookings" },
      { to: "/cabins", icon: HiOutlineHomeModern, label: "Cabins" },
      { to: "/smart-pricing", icon: HiOutlineTag, label: "Pricing" },
    ],
  },
  {
    label: "Admin",
    items: [
      { to: "/users", icon: HiOutlineUsers, label: "Staff" },
      { to: "/settings", icon: HiOutlineCog6Tooth, label: "Settings" },
    ],
  },
];

function MainNav({ closeSidebar }) {
  return (
    <nav aria-label="Main">
      {GROUPS.map((group) => (
        <NavGroup key={group.label}>
          <GroupLabel>{group.label}</GroupLabel>
          <NavList>
            {group.items.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <StyledNavLink to={to} onClick={closeSidebar}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </StyledNavLink>
              </li>
            ))}
          </NavList>
        </NavGroup>
      ))}
    </nav>
  );
}

export default MainNav;
