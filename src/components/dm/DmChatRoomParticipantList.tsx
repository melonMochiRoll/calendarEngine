import React, { FC } from 'react';
import styled from '@emotion/styled';
import { useChatRoomParticipants } from 'Src/hooks/queries/useChatRoomParticipants';
import useUser from 'Src/hooks/queries/useUser';
import DmChatRoomParticipantItem from './DmChatRoomParticipantItem';
import { useInView } from 'Src/hooks/utils/useInView';
import RefreshIcon from '@mui/icons-material/Refresh';
import { CircularProgress } from '@mui/material';

const DmChatRoomParticipantList: FC = () => {
  const { data: userData } = useUser();

  const {
    data: participantsData,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError,
  } = useChatRoomParticipants();

  const sentinelRef = useInView(() => fetchNextPage(), {
    enable: hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
    rootMargin: '100px 0px 0px 0px',
  });

  const participants = participantsData.pages.flatMap(page => page.participants);

  return (
    <ParticipantSection>
      <ParticipantCount>{`참가자 목록 - ${participantsData.pages[0].participantCount}`}</ParticipantCount>
      <ParticipantUl>
        {
          participants.map((participant) => {
            const isMe = userData.id === participant.UserId;

            return (
              <DmChatRoomParticipantItem
                key={participant.id} 
                participant={participant}
                isMe={isMe} />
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
      </ParticipantUl>
    </ParticipantSection>
  );
};

export default DmChatRoomParticipantList;

const ParticipantSection = styled.section`
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 0 10px 100px 10px;
  gap: 10px;
  overflow-y: auto;
`;

const ParticipantUl = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  padding: 0;
`;

const ParticipantCount = styled.h2`
  font-size: 18px;
  color: var(--gray-4);
  margin: 0;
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