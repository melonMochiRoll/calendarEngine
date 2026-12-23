import React, { FC, Suspense, useState } from 'react';
import styled from '@emotion/styled';
import ModalLoadingCircular from 'Src/components/async/skeleton/ModalLoadingCircular';
import { useDebounce } from 'Src/hooks/utils/useDebounce';
import SharedspaceMemberSearchHeader from './SharedspaceMemberSearchHeader';
import SharedspaceMemberSearchMain from './SharedspaceMemberSearchMain';
import { TSearchUser } from 'Src/typings/types';

export interface SharedspaceMemberSearchModalProps {
  setTargetOwner: (target: Pick<TSearchUser, 'id' | 'email' | 'nickname'>) => void,
};

const SharedspaceMemberSearchModal: FC<SharedspaceMemberSearchModalProps> = ({
  setTargetOwner,
}) => {
  const [ query, setQuery ] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  return (
    <Block onClick={e => e.stopPropagation()}>
      <SharedspaceMemberSearchHeader
        query={query} 
        setQuery={setQuery} />
      <Suspense fallback={<ModalLoadingCircular />}>
        <SharedspaceMemberSearchMain
          query={debouncedQuery}
          setTargetOwner={setTargetOwner} />
      </Suspense>
    </Block>
  );
};

export default SharedspaceMemberSearchModal;

const Block = styled.div`
  display: flex;
  flex-direction: column;
  width: 650px;
  height: 500px;
  border: 1px solid #1d2126;
  border-radius: 15px;
  background-color: var(--black);
  box-shadow: 1px 1px 10px 2px #000;
`;