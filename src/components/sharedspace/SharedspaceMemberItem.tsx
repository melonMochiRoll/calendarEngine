import React, { FC, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RoleDictionary, SharedspaceMembersRoles, TSharedspaceMembersRoles, TSpaceMembers } from 'Src/typings/types';
import ProfileAvatar from '../ProfileAvatar';
import { CircularProgress, Divider, Menu, MenuItem } from '@mui/material';
import useMenu from 'Src/hooks/utils/useMenu';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { alreadyRequest, defaultToastOption, muiMenuDarkModeSx, waitingMessage } from 'Src/constants/notices';
import { sendFriendship } from 'Src/api/friendshipsApi';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { createDmChatRoom } from 'Src/api/chatroomsApi';
import { useNavigate, useParams } from 'react-router-dom';
import { PATHS } from 'Src/constants/paths';
import { useQueryClient } from '@tanstack/react-query';
import { kickSharedspace, updateSharedspaceMember } from 'Src/api/sharedspacesApi';
import { GET_SHAREDSPACE_MEMBERS_KEY } from 'Src/constants/queryKeys';

interface SharedspaceMemberItemProps {
  member: TSpaceMembers,
  isOwner: boolean,
  isMe: boolean,
};

const SharedspaceMemberItem: FC<SharedspaceMemberItemProps> = ({
  member,
  isOwner,
  isMe,
}) => {
  const navigate = useNavigate();
  const { SharedspaceId } = useParams();
  const qc = useQueryClient();

  const [ isLoading, setIsLoading ] = useState(false);
  const [ isSent, setIsSent ] = useState(false);
  const isSubmitting = useRef(false);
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
    setIsLoading(true);

    try {
      const response = await createDmChatRoom(targetUserId);
      
      navigate(`${PATHS.CHATROOM}/${response.ChatRoomId}`);
    } catch (err) {
      toast.error(waitingMessage, defaultToastOption);
    } finally {
      isSubmitting.current = false;
      setIsLoading(false);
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
      setIsLoading(false);
    }
  };

  const handleUpdateMemberRole = async (
    SharedspaceId: string | undefined,
    MemberId: string,
    role: TSharedspaceMembersRoles
  ) => {
    if (!SharedspaceId || isSubmitting.current) return;
    
    isSubmitting.current = true;
    setIsLoading(true);

    try {
      await updateSharedspaceMember(SharedspaceId, MemberId, role);
      await qc.refetchQueries({ queryKey: [GET_SHAREDSPACE_MEMBERS_KEY, SharedspaceId] });
    } catch (err) {
      toast.error(waitingMessage, defaultToastOption);
    } finally {
      isSubmitting.current = false;
      setIsLoading(false);
    }
  };

  const handleKickMember = async (
    SharedspaceId: string | undefined,
    MemberId: string,
  ) => {
    if (!SharedspaceId || isSubmitting.current) return;

    isSubmitting.current = true;
    setIsLoading(true);

    try {
      await kickSharedspace(SharedspaceId, MemberId);
      await qc.refetchQueries({ queryKey: [GET_SHAREDSPACE_MEMBERS_KEY, SharedspaceId] });
    } catch (err) {
      toast.error(waitingMessage, defaultToastOption);
    } finally {
      isSubmitting.current = false;
      setIsLoading(false);
    }
  };

  return (
    <ParticipantLi hoverMenuId={hoverMenuId}>
      <ProfileImageWrapper onClick={() => {}}>
        <ProfileAvatar
          ProfileImage={member.ProfileImage}
          email={member.email}
          size='large' />
      </ProfileImageWrapper>
      <InfoWrapper>
        <NicknameSpan>{member.nickname}</NicknameSpan>
        <EmailSpan>{member.email}</EmailSpan>
      </InfoWrapper>
      {
        !isMe &&
        <HoverMenu id={hoverMenuId}>
          <Button
            disabled={isMe || isLoading}
            onClick={(e) => {
              e.stopPropagation();
              onOpen(e);
            }}>
            {isLoading ? <CircularProgress size={30} /> : <MoreHorizIcon fontSize='large' />}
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
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          transformOrigin={{ vertical: 'top', horizontal: 'center' }}
          sx={muiMenuDarkModeSx}>
            <MenuItem onClick={() => handleCreateDmChatRoom(member.id)}>
              <span>DM</span>
            </MenuItem>
            <MenuItem disabled={isSent} onClick={() => handleSendFriendship(member.id)}>
              <span>{isSent ? '요청 보냄' : '친구 요청'}</span>
            </MenuItem>
            {
              isOwner &&
                <>
                  <Divider />
                  {
                    member.RoleName !== SharedspaceMembersRoles.MEMBER &&
                      <MenuItem onClick={() => handleUpdateMemberRole(SharedspaceId, member.id, SharedspaceMembersRoles.MEMBER)}>
                        <span>{`${RoleDictionary.MEMBER}로 등급 변경`}</span>
                      </MenuItem>
                  }
                  {
                    member.RoleName !== SharedspaceMembersRoles.VIEWER &&
                      <MenuItem onClick={() => handleUpdateMemberRole(SharedspaceId, member.id, SharedspaceMembersRoles.VIEWER)}>
                        <span>{`${RoleDictionary.VIEWER}로 등급 변경`}</span>
                      </MenuItem>
                  }
                  <Divider />
                  <MenuItem onClick={() => handleKickMember(SharedspaceId, member.id)}>
                    <span>서버 추방</span>
                  </MenuItem>
                </>
            }
        </Menu>
      }
    </ParticipantLi>
  );
};

export default SharedspaceMemberItem;

const ParticipantLi = styled.li<{ hoverMenuId?: string }>`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 65px;
  padding: 5px 10px;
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