import React, { FC, useRef, useState } from 'react';
import styled from '@emotion/styled';
import ProfileAvatar from 'Src/components/ProfileAvatar';
import { TSearchUser } from 'Src/typings/types';
import { useParams } from 'react-router-dom';
import { sendInvite } from 'Src/api/inviteApi';
import { CircularProgress } from '@mui/material';

interface SharedspaceInviteUserItemProps {
  user: TSearchUser,
};

const SharedspaceInviteUserItem: FC<SharedspaceInviteUserItemProps> = ({
  user,
}) => {
  const { SharedspaceId } = useParams();
  const [ isLoading, setIsLoading ] = useState(false);
  const isSubmitting = useRef(false);
  const [ isSent, setIsSent ] = useState('');
  const { email, nickname, ProfileImage } = user;

  const handleSendInvite = async () => {
    if (!SharedspaceId || isSubmitting.current) return;

    isSubmitting.current = true;
    setIsLoading(true);

    try {
      await sendInvite(SharedspaceId, email);
      setIsSent('초대 요청 보냄');
    } catch (err) {
      setIsSent('이미 요청 보냄');
    } finally {
      isSubmitting.current = false;
      setIsLoading(false);
    }
  };

  return (
    <Item>
      <ProfileWrapper>
        <ProfileAvatar
          ProfileImage={ProfileImage}
          email={email} />
      </ProfileWrapper>
      <InfoWrapper>
        <InfoNickname>{nickname}</InfoNickname>
        <InfoEmail>{email}</InfoEmail>
      </InfoWrapper>
      {
        isLoading ?
          <CircularProgress size={30} />
          :
          <Button
            onClick={() => handleSendInvite()}
            disabled={isLoading || Boolean(isSent)}>
            {isSent ? isSent : '초대'}
          </Button>
      }
    </Item>
  );
};

export default SharedspaceInviteUserItem;

const Item = styled.li`
  display: flex;
  align-items: center;
  width: 100%;
  color: var(--white);
  list-style: none;
  gap: 15px;
  padding: 10px 15px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const ProfileWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 10%;
`;

const InfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 70%;
`;

const InfoNickname = styled.span`
  font-size: 20px;
`;

const InfoEmail = styled.span`
  font-size: 18px;
  color: var(--gray-6);
`;

const DisableButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20%;
  font-size: 20px;
  color: #828282;
`;

const Button = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20%;
  color: var(--white);
  font-size: 20px;
  border: none;
  background-color: transparent;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;