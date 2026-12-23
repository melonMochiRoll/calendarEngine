
import React, { FC } from 'react';
import styled from '@emotion/styled';
import ProfileAvatar from 'Src/components/ProfileAvatar';
import { TSearchUser } from 'Src/typings/types';
import { useAppDispatch } from 'Src/hooks/reduxHooks';
import { closeModal } from 'Src/features/modalSlice';

interface SharedspaceMemberSearchItemProps {
  member: TSearchUser,
  setTargetOwner: (target: Pick<TSearchUser, 'id' | 'email' | 'nickname'>) => void,
};

const SharedspaceMemberSearchItem: FC<SharedspaceMemberSearchItemProps> = ({
  member,
  setTargetOwner,
}) => {
  const dispatch = useAppDispatch();
  const { email, nickname, ProfileImage } = member;

  const handleMemberLiClick = (target: TSearchUser) => {
    const { id, email, nickname } = target;
    
    setTargetOwner({ id, email, nickname });
    dispatch(closeModal())
  };

  return (
    <MemberLi onClick={() => handleMemberLiClick(member)}>
      <ProfileDiv>
        <ProfileAvatar
          ProfileImage={ProfileImage}
          email={email} />
      </ProfileDiv>
      <InfoDiv>
        <InfoNicknameSpan>{nickname}</InfoNicknameSpan>
        <InfoEmailSpan>{email}</InfoEmailSpan>
      </InfoDiv>
    </MemberLi>
  );
};

export default SharedspaceMemberSearchItem;

const MemberLi = styled.li`
  display: flex;
  align-items: center;
  width: 100%;
  color: var(--white);
  list-style: none;
  gap: 15px;
  padding: 10px 15px;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const ProfileDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 10%;
`;

const InfoDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 70%;
`;

const InfoNicknameSpan = styled.span`
  font-size: 20px;
`;

const InfoEmailSpan = styled.span`
  font-size: 18px;
  color: var(--gray-6);
`;