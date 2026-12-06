import React, { FC } from 'react';
import styled from '@emotion/styled';
import RenderUserProfile from 'Components/auth/RenderUserProfile';
import { useSharedspace } from 'Src/hooks/queries/useSharedspace';

interface SharedspaceHeaderProps {};

const SharedspaceHeader: FC<SharedspaceHeaderProps> = ({}) => {
  const { data: spaceData } = useSharedspace();

  return (
    <Header>
      <SpaceTitle>{spaceData.name}</SpaceTitle>
      <RenderUserProfile />
    </Header>
  );
};

export default SharedspaceHeader;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 50px;
  padding: 30px;
  border-bottom: 1px solid var(--light-gray);
  background-color: var(--black);
  z-index: 1;
`;

const SpaceTitle = styled.h1`
  font-size: 28px;
  color: var(--white);
  margin: 0;
`;