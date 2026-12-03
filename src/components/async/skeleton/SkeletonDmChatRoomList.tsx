import React, { FC } from 'react';
import styled from '@emotion/styled';
import { Skeleton } from '@mui/material';

const SkeletonDmChatRoomList: FC = () => {
  const skeleton = [
    { previewUsers: 100 },
    { previewUsers: 150 },
    { previewUsers: 130 },
    { previewUsers: 120 },
    { previewUsers: 130 },
  ];

  return (
    <DmChatRoomsUl>
      {
        skeleton.map((v: typeof skeleton[0], idx: number) => {
          return (
            <Li key={idx}>
              <Skeleton variant="circular" width={55} height={55} sx={{ bgcolor: 'grey.800' }} />
              <Skeleton variant='text' width={`${v.previewUsers}px`} sx={{ bgcolor: 'grey.800', fontSize: '20px' }} />
            </Li>
          );
        })
      }
    </DmChatRoomsUl>
  );
};

export default SkeletonDmChatRoomList;

const DmChatRoomsUl = styled.ul`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  align-items: center;
  width: 300px;
  height: 100%;
  margin: 0;
  padding: 0;
  border-right: 2px solid var(--black);
  background-color: var(--dark-gray);
  gap: 15px;
  z-index: 1;
`;

const Li = styled.li`
  display: flex;
  align-items: center;
  width: 100%;
  height: 75px;
  color: var(--white);
  padding: 10px 10px;
  gap: 10px;
`;