import React, { FC } from 'react';
import styled from '@emotion/styled';
import { useAppDispatch, useAppSelector } from 'Hooks/reduxHooks';
import { ModalName } from 'Typings/types';
import { closeModal } from 'Src/features/modalSlice';
import { ErrorBoundary } from 'react-error-boundary';
import ModalFallback from '../async/fallbackUI/ModalFallback';
import { useQueryErrorResetBoundary } from '@tanstack/react-query';

export const modals = {
  [ModalName.SEARCH]: React.lazy(() => import('Components/modal/search/SearchModal')),
  [ModalName.SHAREDSPACEMANAGER]: React.lazy(() => import('Components/modal/sharedspaceManager/SharedspaceManagerModal')),
  [ModalName.TODO_INPUT]: React.lazy(() => import('Components/modal/todo/TodoInput')),
  [ModalName.TODO_DETAIL]: React.lazy(() => import('Components/modal/todo/TodoDetail')),
  [ModalName.TODO_UPDATE]: React.lazy(() => import('Components/modal/todo/TodoUpdate')),
  [ModalName.JOINREQUEST_SENDER]: React.lazy(() => import('Components/modal/joinrequest/joinrequestSender/JoinRequestSenderModal')),
  [ModalName.JOINREQUEST_MANAGER]: React.lazy(() => import('Components/modal/joinrequest/joinrequestManager/JoinRequestManagerModal')),
  [ModalName.JOINREQUEST_DETAIL]: React.lazy(() => import('Components/modal/joinrequest/joinrequestManager/JoinRequestDetail')),
  [ModalName.IMAGE_VIEWER]: React.lazy(() => import('Components/modal/imageViewer/ImageViewer')),
  [ModalName.SHAREDSPACE_INVITE_SEND]: React.lazy(() => import('Components/modal/sharedspaceInviteSend/SharedspaceInviteSendModal')),
  [ModalName.SHAREDSPACE_INVITE_RECEIVED]: React.lazy(() => import('Components/modal/sharedspaceInviteReceived/SharedspaceInviteReceivedModal')),
  [ModalName.PROFILEIMAGE_UPDATER]: React.lazy(() => import('Src/components/modal/profileImageUpdater/ProfileImageUpdaterModal')),
  [ModalName.FRIENDSHIPS]: React.lazy(() => import('Src/components/modal/friendships/FriendshipsModal')),
  [ModalName.CHATROOM_CREATER]: React.lazy(() => import('Src/components/modal/chatroom/chatroomCreater/ChatRoomCreaterModal')),
  [ModalName.CHATROOM_UPDATER]: React.lazy(() => import('Src/components/modal/chatroom/chatroomUpdater/ChatRoomUpdaterModal')),
  [ModalName.CHATROOM_DELETER]: React.lazy(() => import('Src/components/modal/chatroom/chatroomDeleter/ChatRoomDeleterModal')),
  [ModalName.SHAREDSPACE_MEMBER_SEARCH]: React.lazy(() => import('Src/components/modal/sharedspaceMemberSearch/SharedspaceMemberSearchModal')),
  [ModalName.CONFIRM]: React.lazy(() => import('Src/components/modal/common/ConfirmModal')),
};

const RenderModal: FC = () => {
  const dispatch = useAppDispatch();
  const modalStack = useAppSelector(state => state.modal);
  const { reset } = useQueryErrorResetBoundary();

  if (!modalStack.length) return null;

  function onClose() {
    reset();
    dispatch(closeModal());
  }

  return (
    modalStack.map((modal, idx) => {
      const ModalComponent = modals[modal.name] as React.LazyExoticComponent<React.ComponentType<any>>;

      return (
        <Backdrop
          key={modal.name}
          zIndex={100 + idx}
          isBottom={!idx}
          onClick={onClose}>
          <ErrorBoundary
            onReset={reset}
            fallbackRender={(props) => <ModalFallback errorProps={props} />}>
            <ModalComponent { ...modal.props } />
          </ErrorBoundary>
        </Backdrop>
      );
    })
  );
};

export default RenderModal;

const Backdrop = styled.div<{ zIndex: number, isBottom: boolean }>`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  background-color: ${({ isBottom }) => isBottom ? 'rgba(0, 0, 0, 0.8)' : ''};
  z-index: ${({ zIndex }) => zIndex};
`;