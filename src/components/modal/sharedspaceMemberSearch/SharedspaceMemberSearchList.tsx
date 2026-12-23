import React, { FC, memo } from 'react';
import styled from '@emotion/styled';
import { CircularProgress } from '@mui/material';
import { TSearchUser } from 'Src/typings/types';
import RefreshIcon from '@mui/icons-material/Refresh';
import ErrorIcon from '@mui/icons-material/ErrorOutline';
import SharedspaceMemberSearchItem from './SharedspaceMemberSearchItem';

interface SharedspaceMemberSearchListProps {
  query: string,
  searchMembers: TSearchUser[],
  sentinelRef: React.MutableRefObject<HTMLDivElement | null>,
  fetchNextPage: () => void,
  isFetchingNextPage: boolean,
  isFetchNextPageError: boolean,
  setTargetOwner: (target: Pick<TSearchUser, 'id' | 'email' | 'nickname'>) => void,
};

const SharedspaceMemberSearchList: FC<SharedspaceMemberSearchListProps> = ({
  query,
  searchMembers,
  sentinelRef,
  fetchNextPage,
  isFetchingNextPage,
  isFetchNextPageError,
  setTargetOwner,
}) => {
  return (
    <>
      {searchMembers.length ?
        <MemberList>
          {
            searchMembers.map((member) => {
              return (
                <SharedspaceMemberSearchItem
                  key={member.email}
                  member={member}
                  setTargetOwner={setTargetOwner} />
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
        </MemberList>
        :
        <NotFoundBlock>
          <ErrorIcon sx={ErrorInlineStyle} />
          <NotFoundMessage>{`"${query}" 에 대한 검색 결과가 없습니다.`}</NotFoundMessage>
        </NotFoundBlock>
      }
    </>
  );
};

export default memo(SharedspaceMemberSearchList);

const MemberList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
`;

const NotFoundBlock = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
`;

const ErrorInlineStyle = {
  color: 'var(--white)',
  fontSize: '64px',
  paddingBottom: '15px',
};

const NotFoundMessage = styled.span`
  color: var(--white);
  font-size: 20px;
  font-weight: 600;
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