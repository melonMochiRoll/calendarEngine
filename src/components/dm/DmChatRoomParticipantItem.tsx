import React, { FC, useRef, useState } from 'react';
import styled from '@emotion/styled';
import ProfileAvatar from '../ProfileAvatar';
import useMenu from 'Src/hooks/utils/useMenu';
import { Menu, MenuItem } from '@mui/material';
import { TChatRoomParticipant } from 'Src/typings/types';
import { alreadyRequest, defaultToastOption, muiMenuDarkModeSx, waitingMessage } from 'Src/constants/notices';
import { useNavigate } from 'react-router-dom';
import { createDmChatRoom } from 'Src/api/chatroomsApi';
import { PATHS } from 'Src/constants/paths';
import { toast } from 'react-toastify';
import { sendFriendship } from 'Src/api/friendshipsApi';
import { AxiosError } from 'axios';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

interface DmChatRoomParticipantsItemProps {
  participant: TChatRoomParticipant,
  isMe: boolean,
};

const DmChatRoomParticipantItem: FC<DmChatRoomParticipantsItemProps> = ({
  participant,
  isMe,
}) => {
  const navigate = useNavigate();
  const isSubmitting = useRef(false);
  const [ isSent, setIsSent ] = useState(false);
  const hoverMenuId = 'hoverMenu';

  const {
    anchorEl,
    open,
    onOpen,
    onClose,
  } = useMenu();

  const handleCreateDmChatRoom = async (targetUserId: string) => {
    if (isSubmitting.current) return;

    isSubmitting.current = true;

    try {
      const response = await createDmChatRoom(targetUserId);
      
      navigate(`${PATHS.CHATROOM}/${response.ChatRoomId}`);
    } catch (err) {
      toast.error(waitingMessage, defaultToastOption);
    } finally {
      isSubmitting.current = false;
    }
  };

  const handleSendFriendship = async (RequesteeId: string) => {
    if (isSubmitting.current) return;

    isSubmitting.current = true;

    try {
      await sendFriendship(RequesteeId);
    } catch (err) {
      let message = waitingMessage;

      if (err instanceof AxiosError) {
        if (err.response?.status === 409) {
          message = alreadyRequest;
        }
      }

      toast.error(message, defaultToastOption);
    } finally {
      isSubmitting.current = false;
      setIsSent(true);
    }
  };

  return (
    <ParticipantLi hoverMenuId={hoverMenuId}>
      <ProfileImageWrapper>
        <ProfileAvatar
          ProfileImage={participant.ProfileImage}
          email={participant.email}
          size='large' />
      </ProfileImageWrapper>
      <InfoWrapper>
        <NicknameSpan>{participant.nickname}</NicknameSpan>
        <EmailSpan>{participant.email}</EmailSpan>
      </InfoWrapper>
      {
        !isMe &&
        <HoverMenu id={hoverMenuId}>
          <Button
            disabled={isMe}
            onClick={(e) => {
              e.stopPropagation();
              onOpen(e);
            }}>
            <MoreHorizIcon fontSize='large' />
          </Button>
        </HoverMenu>
      }
      {
        anchorEl &&
        <Menu
          aria-labelledby='demo-positioned-button'
          anchorEl={anchorEl}
          open={open}
          onClick={onClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          transformOrigin={{ vertical: 'top', horizontal: 'center' }}
          sx={muiMenuDarkModeSx}>
            <MenuItem onClick={() => handleCreateDmChatRoom(participant.UserId)}>
              <span>DM</span>
            </MenuItem>
            <MenuItem disabled={isSent} onClick={() => handleSendFriendship(participant.UserId)}>
              <span>{isSent ? '요청 보냄' : '친구 요청'}</span>
            </MenuItem>
        </Menu>
      }
    </ParticipantLi>
  );
};

export default DmChatRoomParticipantItem;

const ParticipantLi = styled.li<{ hoverMenuId?: string }>`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 65px;
  list-style: none;
  gap: 10px;

  &:hover {
    background-color: rgba(0, 0, 0, 0.1);

    #${({hoverMenuId}) => hoverMenuId} {
      visibility: visible;
    }
  }
`;

const ProfileImageWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 15%;
  cursor: pointer;
`;

const InfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 85%;
`;

const NicknameSpan = styled.span`
  font-size: 20px;
  color: var(--gray-3);
`;

const EmailSpan = styled.span`
  font-size: 16px;
  color: var(--gray-6);
`;

const Button = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--white);
  border: none;
  border-radius: 12px;
  background-color: transparent;
  cursor: pointer;
  transition: all 0.1s linear;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const HoverMenu = styled.div`
  position: absolute;
  visibility: hidden;
  top: 0;
  right: 0;
  padding: 15px;
`;