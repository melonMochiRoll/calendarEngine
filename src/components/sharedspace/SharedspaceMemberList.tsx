import React, { FC } from 'react';
import styled from '@emotion/styled';
import { useSharedspacemembers } from 'Src/hooks/queries/useSharedspacemembers';
import SharedspaceMemberItem from './SharedspaceMemberItem';
import { useSharedspace } from 'Src/hooks/queries/useSharedspace';
import useUser from 'Src/hooks/queries/useUser';
import { useInView } from 'Src/hooks/utils/useInView';
import { CircularProgress } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

const SharedspaceMemberList: FC = () => {
  const {
    data: membersData,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError,
  } = useSharedspacemembers();
  const { data: spaceData } = useSharedspace();
  const { data: userData } = useUser();

  const sentinelRef = useInView(() => fetchNextPage(), {
    enable: hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
    rootMargin: '100px 0px 0px 0px',
  });

  const members = membersData.pages.flatMap(page => page.members);

  return (
    <MemberSection>
      <MemberCount>{`참가자 목록 - ${membersData.pages[0].memberCount}`}</MemberCount>
      <MemberUl>
        {
          members.map(member => {
            return (
              <SharedspaceMemberItem
                key={member.id}
                member={member}
                isOwner={spaceData.permission.isOwner}
                isMe={userData.id === member.UserId} />
            );
          })
        }
        {isFetchingNextPage && <CircularProgress size={35} />}
        <SentinelDiv ref={sentinelRef} />
        {
          isFetchNextPageError &&
          <ErrorDiv>
            <ErrorSpan>문제가 발생했습니다.</ErrorSpan>
            <RetryButton onClick={() => fetchNextPage()}>
              <RefreshIcon />
            </RetryButton>
          </ErrorDiv>
        }
      </MemberUl>
    </MemberSection>
  );
};

export default SharedspaceMemberList;

const MemberSection = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 0;
  padding: 0 10px 100px 10px;
  gap: 10px;
  overflow-y: auto;
`;

const MemberCount = styled.h2`
  font-size: 18px;
  color: var(--gray-4);
  margin: 0;
`;

const MemberUl = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  padding: 0;
`;

const SentinelDiv = styled.div`
  height: 1px;
  flex-shrink: 0;
`;

const ErrorDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 35px 0;
  gap: 10px;
`;

const ErrorSpan = styled.span`
  color: var(--gray-6);
  font-size: 14px;
`;

const RetryButton = styled.button`
  background-color: rgba(0, 0, 0, 0);
  border: none;
  cursor: pointer;

  svg {
    font-size: 45px;
    color: var(--gray-6);

    &:hover {
      color: var(--gray-4);
    }
  }
`;