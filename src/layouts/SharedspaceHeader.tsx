import React, { FC } from 'react';
import styled from '@emotion/styled';
import RenderUserProfile from 'Components/auth/RenderUserProfile';
import RenderSpaceTitle from 'Src/components/layouts/RenderSpaceTitle';

interface SharedspaceHeaderProps {};

const SharedspaceHeader: FC<SharedspaceHeaderProps> = ({}) => {
  return (
    <Header>
      <SpaceInfoWrapper>
        <RenderSpaceTitle />
      </SpaceInfoWrapper>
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
  padding: 30px 0;
  border-bottom: 1px solid var(--light-gray);
  background-color: var(--black);
  z-index: 1;
`;

const SpaceInfoWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-grow: 1;
  flex-shrink: 1;
  align-items: center;
  padding: 0 25px;
`;