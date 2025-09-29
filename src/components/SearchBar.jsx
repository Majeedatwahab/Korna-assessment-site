// SearchBar.jsx
import styled from "styled-components";
import { Search } from "lucide-react";

// Wrapper for the whole search bar
const Wrapper = styled.div`
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 50px;
  padding: 0.5rem 1rem;
  max-width: 400px;
  margin: 1rem auto;
`;

// Input field
const Input = styled.input`
  border: none;
  outline: none;
  flex: 1;
  background: transparent;
  font-size: 1rem;
  color: #333;

  &::placeholder {
    color: #888;
  }
`;

// Icon wrapper
const IconWrapper = styled.div`
  margin-right: 0.5rem;
  color: #666;
`;

export default function SearchBar() {
    return (
        <Wrapper>
            <IconWrapper>
                <Search size={20} />
            </IconWrapper>
            <Input type="text" placeholder="Search..." />
        </Wrapper>
    );
}
