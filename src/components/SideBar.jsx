import styled from "styled-components";
import data from "../data/StaffPicks.json";
import topics from "../data/topics.json";
import follows from "../data/Follows.json";
import { FaStar } from "react-icons/fa6";
import { MdOutlineBookmarkAdd } from "react-icons/md";

const SideWrapper = styled.aside`
  flex: 1;
  position: relative;
  padding-left: 28px;
  border-left: 1px solid #e0e0e0;

  @media (max-width: 768px) {
    display: none;
  }
`;

/* Staff Picks */
const Staff = styled.div`
  padding: 0.8rem 0;
`;

const StaffTitle = styled.h2`
  font-size: 1.1rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: #000;
`;

const AuthorRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: #757575;
`;

const BoldText = styled.span`
  font-weight: 600;
  color: #000;
  font-size: 0.8em;
`;

const Title = styled.h3`
  margin: 6px 0 0 0;
  font-size: 1rem;
  font-weight: 600;
  color: #000;
  line-height: 1.4;
  cursor: pointer;

  
`;

const Date = styled.span`
  font-size: 0.8rem;
  color: #999;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
`;

const SpanList = styled.span`
 color: #999;
  display: inline-block;
  margin-top: 0.8rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

/* Topics */
const TopicHeader = styled.h2`
  font-size: 1.1rem;
  margin-top: 2.5rem;
  margin-bottom: 1.2rem;
  font-weight: 700;
  color: #000;
`;

const ButtonWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

const TopicButton = styled.button`
  background: #f2f2f2;
  border: none;
  border-radius: 50px;
  color: #000;
  cursor: pointer;
  font-size: 0.8rem;
  padding: 6px 12px;
  transition: background 0.2s;

  &:hover {
    background: #e0e0e0;
  }
`;

/* Who to follow */
const FollowSection = styled.div`
  margin-top: 2.5rem;
`;

const FollowTitle = styled.p`
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #000;
`;

const FollowWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`;

const FollowLeft = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

const Avatar = styled.img`
  width: 25px;
  height: 25px;
  border-radius: 50%;
  object-fit: cover;
`;

const FollowInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const FollowName = styled.p`
  font-weight: 600;
  font-size: 0.95rem;
  margin: 0;
  color: #000;
`;

const FollowCategory = styled.p`
  font-size: 0.8rem;
  color: #000;
  margin: 0;
`;

const FollowRole = styled.p`
  font-size: 0.8rem;
  color: #757575;
  margin: 0;
`;

const FollowButton = styled.button`
  padding: 6px 14px;
  border: 1px solid #000;
  background: transparent;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #f2f2f2;
  }
`;

/* Reading List */
const DownTitle = styled.h2`
  font-size: 1.1rem;
  margin-top: 2.5rem;
  margin-bottom: 0.6rem;
  font-weight: 700;
  color: #000;
`;

const DownText = styled.p`
  font-size: 0.9rem;
  line-height: 1.5;
  color: #666;
`;

const DownNav = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  list-style: none;
  padding: 0;
  margin-top: 2rem;
  font-size: 0.75rem;
  color: #757575;

  li a {
    color: #757575;
    text-decoration: none;
  }

  li a:hover {
    text-decoration: underline;
  }
`;

export default function SideBar() {
  return (
    <SideWrapper>
      {/* Staff Picks */}
      <StaffTitle>Staff Picks</StaffTitle>
      {data.StaffPicks.map((staff) => (
        <Staff key={staff.id}>
          <AuthorRow>
            <Avatar src={staff.avatar} alt={staff.author} />
            {staff.category && (
              <>
                <span>In</span>
                <BoldText>{staff.category}</BoldText>
                <span>by</span>
              </>
            )}
            <BoldText>{staff.author}</BoldText>
          </AuthorRow>

          <Title>{staff.title}</Title>

          <MetaRow>
            {staff.id === 2 && (
              <FaStar style={{ color: "#f5a623" }} size={14} />
            )}
            <Date>{staff.date}</Date>
          </MetaRow>
        </Staff>
      ))}
      <SpanList>See the full list</SpanList>

      {/* Topics */}
      <TopicHeader>Recommended topics</TopicHeader>
      <ButtonWrapper>
        {topics.Topics.map((topic) => (
          <TopicButton key={topic.id}>{topic.name}</TopicButton>
        ))}
      </ButtonWrapper>
      <SpanList>See more topics</SpanList>

      {/* Who to follow */}
      <FollowSection>
        <FollowTitle>Who to follow</FollowTitle>
        {follows.Follows.map((follow) => (
          <FollowWrapper key={follow.id}>
            <FollowLeft>
              <Avatar src={follow.avatar} alt={follow.name} />
              <FollowInfo>
                <FollowName>{follow.name}</FollowName>
                {follow.category && (
                  <FollowCategory>{follow.category}</FollowCategory>
                )}
                <FollowRole>{follow.role}</FollowRole>
              </FollowInfo>
            </FollowLeft>
            <FollowButton>Follow</FollowButton>
          </FollowWrapper>
        ))}
        <SpanList>See more suggestions</SpanList>
      </FollowSection>

      {/* Reading List */}
      <DownTitle>Reading List</DownTitle>
      <DownText>
        Click the <MdOutlineBookmarkAdd size={18} /> on any story to easily add
        it to your reading list or a custom list that you can share
      </DownText>

      <DownNav>
        <li><a href="">Help</a></li>
        <li><a href="">Status</a></li>
        <li><a href="">About</a></li>
        <li><a href="">Careers</a></li>
        <li><a href="">Press</a></li>
        <li><a href="">Blog</a></li>
        <li><a href="">Privacy</a></li>
        <li><a href="">Rules</a></li>
        <li><a href="">Terms</a></li>
        <li><a href="">Text to speech</a></li>
      </DownNav>
    </SideWrapper>
  );
}
