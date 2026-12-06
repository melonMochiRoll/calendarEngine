import React, { FC } from 'react';
import styled from '@emotion/styled';
import { useSharedspace } from 'Src/hooks/queries/useSharedspace';

const RenderSpaceTitle: FC = () => {
  const { data: spaceData } = useSharedspace();

  return (
    <SpaceTitle>{spaceData.name}</SpaceTitle>
  );
};

export default RenderSpaceTitle;

const SpaceTitle = styled.h1`
  font-size: 28px;
  color: var(--white);
  margin: 0;
`;