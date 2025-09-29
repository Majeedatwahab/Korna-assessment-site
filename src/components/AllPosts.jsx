import styled from "styled-components";
import data from "../data/Posts.json";
import Tabs from "./Tabs";
import { CircleMinus, Bookmark, Ellipsis } from "lucide-react";
import { FaHandsClapping, FaComment, FaStar } from "react-icons/fa6";

const PostWrapper = styled.div`
  padding: 20px 0;
  display: flex;
  align-items: flex-start;
  border-bottom: 1px solid #e6e6e6;
  width: 70%;
  justify-content: space-between;
  gap: 1rem;

  @media (max-width: 768px) {
    width: 100%;
    padding: 15px 0;
    gap: 0.5rem;
  }
`;

const Post = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Thumbnail = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;

  @media (max-width: 768px) {
    width: 90px;
    height: 90px;
  }
`;

const Avatar = styled.img`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;

  @media (max-width: 768px) {
    width: 24px;
    height: 24px;
  }
`;

const AuthorRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.9rem;
  color: #666;

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
`;

const MutedText = styled.span`
  color: #777;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const BoldText = styled.span`
  font-weight: 600;
  color: #000;
`;

const Title = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
  line-height: 1.4;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Snippet = styled.p`
  font-size: 0.95rem;
  color: #666;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
`;

const DownWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LeftInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 0.85rem;

  @media (max-width: 768px) {
    font-size: 0.7rem;
    gap: 10px;
  }
`;

const StarWrapper = styled(MutedText)`
  gap: 3px; /* star tight with date */
`;

const RightIcons = styled.div`
  display: flex;
  gap: 1rem;
  color: #999;
  cursor: pointer;

  svg {
    transition: color 0.2s ease;
  }

  svg:hover {
    color: #333;
  }
`;

const HideOnMobile = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

export default function AllPosts() {
  return (
    <div style={{ flex: 3 }}>
      <Tabs />
      {data.Posts.map((post) => (
        <PostWrapper key={post.id}>
          <Post>
            <AuthorRow>
              <Avatar src={post.avatar} alt={post.author} />
              <MutedText>In</MutedText>
              <BoldText>{post.category}</BoldText>
              <MutedText>by</MutedText>
              <BoldText>{post.author}</BoldText>
            </AuthorRow>

            <Title>{post.title}</Title>
            <Snippet>{post.snippet}</Snippet>

            <DownWrapper>
              <LeftInfo>
                <StarWrapper>
                  <FaStar size={14} color="gold" />
                  <span>{post.date}</span>
                </StarWrapper>
                <MutedText>
                  <FaHandsClapping /> {post.claps}
                </MutedText>
                <MutedText>
                  <FaComment /> {post.comments}
                </MutedText>
              </LeftInfo>

              <RightIcons>
                <CircleMinus size={18} />
                <HideOnMobile>
                  <Bookmark size={18} />
                </HideOnMobile>
                <Ellipsis size={18} />
              </RightIcons>
            </DownWrapper>
          </Post>

          <Thumbnail src={post.thumbnail} alt={post.title} />
        </PostWrapper>
      ))}
    </div>
  );
}
