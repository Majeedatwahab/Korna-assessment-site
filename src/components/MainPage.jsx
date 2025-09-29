import styled from "styled-components";
import AllPosts from "./AllPosts";
import SideBar from "./SideBar";

// Main container under the header
const Container = styled.main`
  display: flex;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
 

  @media (max-width: 768px) {
    flex-direction: column;
    padding: .5rem;
  }
`;

export default function MainPage() {
    return (
        <Container>
            <AllPosts />
        <SideBar />
        </Container>
    );
}
