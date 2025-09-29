import styled from "styled-components";
import { Menu, SquarePen, Bell } from "lucide-react";
import SearchBar from "./SearchBar";

const Wrapper = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 56px; /* ✅ matches Medium-like height */
  padding: 0 1rem; /* slim horizontal spacing */
  background-color: #fff;
  border-bottom: 1px solid #e0e0e0;
  position: sticky;
  top: 0;
  z-index: 10;
`;

// Left & Right sections
const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

// Brand
const Brand = styled.span`
  font-size: 1rem; /* ✅ smaller, like Medium */
  font-weight: 600;
  margin: 0;
  cursor: pointer;
`;

// Avatar
const Avatar = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #000;
`;

// Icon button
const IconButton = styled.button`
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
`;

// Desktop-only area
const DesktopOnly = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

// Search wrapper
const SearchWrapper = styled.div`
  display: flex;
  align-items: center;

  input {
    border: none;
    outline: none;
  }

  @media (max-width: 768px) {
    input {
      display: none;
    }
  }
`;

export default function Header() {
  return (
    <Wrapper>
      <LeftSection>
        <IconButton aria-label="Menu">
          <Menu size={18} /> 
        </IconButton>
        <Brand>Medium</Brand>

        <SearchWrapper>
          <SearchBar />
        </SearchWrapper>
      </LeftSection>

      <RightSection>
        <DesktopOnly>
          <IconButton aria-label="Write a new post">
            <SquarePen size={18} />
          </IconButton>
          <span style={{ fontSize: "0.9rem" }}>Write</span>

          <IconButton aria-label="Notifications">
            <Bell size={18} />
          </IconButton>
        </DesktopOnly>

        <IconButton aria-label="User Profile">
          <Avatar />
        </IconButton>
      </RightSection>
    </Wrapper>
  );
}
