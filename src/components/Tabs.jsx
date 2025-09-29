import styled from 'styled-components';
import { useState } from 'react';

const TabsContainer = styled.div`
  padding: 1rem;
  width: 70%;

  @media (max-width: 768px) {
    width: 90%;       
    padding: 0.5rem 1rem;
  }
`;

const TabList = styled.ul`
  display: flex;
  list-style: none;
  margin-top: 1rem;
  padding: 0;
  border-bottom: 1px solid #e0e0e0;

  @media (max-width: 768px) {
    overflow-x: auto;  
    gap: 1rem;         
  }
`;

const Tab = styled.li`
  margin-right: 1.5rem;
  cursor: pointer;
  font-weight: bold;
  color: ${(props) => (props.$active ? "#000" : "#666")};
  border-bottom: ${(props) =>
    props.$active ? "2px solid #000" : "2px solid transparent"};
  padding: 0.5rem 0;

  &:hover {
    color: #000;
  }

  @media (max-width: 768px) {
    margin-right: 1rem; 
    font-size: 0.9rem;  
  }
`;


export default function Tabs() {
const [activeTab, setActiveTab] = useState("For you");
   
    return (
        <TabsContainer>
            <TabList>
          <Tab $active={activeTab === "For you"} onClick={() => setActiveTab("For you")}>
            For you
          </Tab>
          <Tab $active={activeTab === "Featured"} onClick={() => setActiveTab("Featured")}>
            Featured
          </Tab>

            </TabList>
        </TabsContainer>
    );
}
