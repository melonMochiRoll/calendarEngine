import React, { FC, useState } from 'react';
import styled from '@emotion/styled';
import { transferSharedspaceOwner } from 'Src/api/sharedspacesApi';
import { ModalName, TSearchUser } from 'Src/typings/types';
import { useQueryClient } from '@tanstack/react-query';
import { useAppDispatch } from 'Src/hooks/reduxHooks';
import { clearModal, closeModal, openModal } from 'Src/features/modalSlice';
import { waitingMessage } from 'Src/constants/notices';
import { GET_SHAREDSPACE_KEY } from 'Src/constants/queryKeys';
import TransferIcon from '@mui/icons-material/WifiProtectedSetup';
import { CircularProgress } from '@mui/material';
import { useParams } from 'react-router-dom';

interface TransferOwnerSection {
  isLoading: boolean,
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>,
  setError: React.Dispatch<React.SetStateAction<string>>,
};

const TransferOwnerSection: FC<TransferOwnerSection> = ({
  isLoading,
  setIsLoading,
  setError,
}) => {
  const { SharedspaceId } = useParams();
  const qc = useQueryClient();
  const dispatch = useAppDispatch();
  
  const [ targetOwner, setTargetOwner ] = useState<Pick<TSearchUser, 'id' | 'email' | 'nickname'> | null>(null);

  const transferSharedspaceOwnerSubmit = async (
    SharedspaceId: string | undefined,
    targetOwnerId: string
  ) => {
    if (!SharedspaceId || !targetOwnerId || isLoading) return;
    setIsLoading(true);

    try {
      await transferSharedspaceOwner(SharedspaceId, targetOwnerId);
      await qc.refetchQueries({ queryKey: [GET_SHAREDSPACE_KEY, SharedspaceId] });
      dispatch(clearModal());
    } catch (err) {
      setError(waitingMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Section>
      <Label>
        <TransferIcon fontSize='large' sx={{ marginRight: '15px' }}/>
        <Title>스페이스 소유자 이전</Title>
      </Label>
      <InputDiv>
        <MemberSelectButton
          type='button'
          onClick={() => dispatch(openModal({
            name: ModalName.SHAREDSPACE_MEMBER_SEARCH,
            props: { setTargetOwner: (target) => setTargetOwner(target) }
          }))}>
          {targetOwner ? targetOwner.nickname : '대상 선택'}
        </MemberSelectButton>
        <Span>에게 소유자를 이전합니다.</Span>
        {
          targetOwner &&
            <SubmitButton
              onClick={() => {
                dispatch(openModal({
                  name: ModalName.CONFIRM,
                  props: {
                    title: '스페이스 소유자 이전',
                    message: `${targetOwner.nickname}에게 권한을 이전하시겠습니까?`,
                    confirmText: '이전',
                    onConfirm: () => transferSharedspaceOwnerSubmit(SharedspaceId, targetOwner.id),
                    variant: 'warning',
                  },
                }));
              }}
              type='button'
              disabled={isLoading}>
              {isLoading ? <CircularProgress size={15} /> : '확정'}
            </SubmitButton>
        }
      </InputDiv>
    </Section>
  );
};

export default TransferOwnerSection;

const Label = styled.label`
  display: flex;
  align-items: center;
  padding: 0 15px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 500;
`;

const InputDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 15px;
`;

const Span = styled.span`
  font-size: 22px;
`;

const Footer = styled.footer`
  display: flex;
  flex-direction: row-reverse;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const SubmitButton = styled.button`
  font-size: 16px;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  padding: 5px 10px;
  color: var(--white);
  background-color: var(--orange);
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    color: var(--orange);
    background-color: var(--white);
  }
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 20px 0;
`;

const MemberSelectButton = styled.button`
  width: 200px;
  padding: 5px 10px;
  border: none;
  font-size: 20px;
  color: var(--white);
  border-bottom: 1px solid var(--white);
  background-color: var(--black);
  cursor: pointer;

  &:hover {
    color: var(--white);
    background-color: var(--black);
  }
`;