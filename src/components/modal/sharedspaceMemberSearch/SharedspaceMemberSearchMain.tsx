import React, { FC } from 'react';
import styled from '@emotion/styled';
import SearchIcon from '@mui/icons-material/SearchRounded';
import { useSearchMembers } from 'Src/hooks/queries/useSearchMembers';
import { useInView } from 'Src/hooks/utils/useInView';
import SharedspaceMemberSearchList from './SharedspaceMemberSearchList';
import { TSearchUser } from 'Src/typings/types';

interface SharedspaceMemberSearchMainProps {
  query: string,
  setTargetOwner: (target: Pick<TSearchUser, 'id' | 'email' | 'nickname'>) => void,
};

const SharedspaceMemberSearchMain: FC<SharedspaceMemberSearchMainProps> = ({
  query,
  setTargetOwner,
}) => {
  const {
    data: searchMembersData,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError,
  } = useSearchMembers(query);

  const sentinelRef = useInView(() => fetchNextPage(), {
    enable: hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
    rootMargin: '100px 0px 0px 0px',
  });

  const searchMembers = searchMembersData.pages.flatMap(page => page.members);

  return (
    <Main>
    {
      query ?
        <SharedspaceMemberSearchList
          query={query}
          searchMembers={searchMembers}
          sentinelRef={sentinelRef}
          fetchNextPage={fetchNextPage}
          isFetchingNextPage={isFetchingNextPage}
          isFetchNextPageError={isFetchNextPageError}
          setTargetOwner={setTargetOwner} />
        :
        <SearchIcon sx={{ color: 'var(--light-gray)', fontSize: '250px' }} />
    }
    </Main>
  );
};

export default SharedspaceMemberSearchMain;

const Main = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 85%;
`;