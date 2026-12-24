import React, { FC, useState } from 'react';
import styled from '@emotion/styled';
import { transferSharedspaceOwner } from 'Api/sharedspacesApi';
import { useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { GET_SHAREDSPACE_KEY } from 'Constants/queryKeys';
import { waitingMessage } from 'Constants/notices';
import { CircularProgress } from '@mui/material';
import { useAppDispatch } from 'Src/hooks/reduxHooks';
import { closeModal, openModal } from 'Src/features/modalSlice';
import TransferIcon from '@mui/icons-material/WifiProtectedSetup';
import { ModalName, TSearchUser } from 'Src/typings/types';
import SharedspaceSettingsForm from './SharedspaceSettingsForm';

interface SharedspaceManagerMainProps {};

const SharedspaceManagerMain: FC<SharedspaceManagerMainProps> = ({}) => {
  const { SharedspaceId } = useParams();
  const qc = useQueryClient();
  const dispatch = useAppDispatch();
  const [ isLoading, setIsLoading ] = useState(false);
  const [ error, setError ] = useState('');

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
      dispatch(closeModal());
    } catch (err) {
      setError(waitingMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const formId = 'settings-form';

  return (
    <MainDiv>
      <SharedspaceSettingsForm
        formId={formId}
        setIsLoading={setIsLoading}
        setError={setError} />
      <TransferOwnerSection>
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
                onClick={() => transferSharedspaceOwnerSubmit(SharedspaceId, targetOwner.id)}
                type='button'
                disabled={isLoading}>
                {isLoading ? <CircularProgress size={15} /> : '확정'}
              </SubmitButton>
          }
        </InputDiv>
      </TransferOwnerSection>
      <Footer>
        <SubmitButton
          form={formId}
          type='submit'
          disabled={isLoading}>
          {isLoading ? <CircularProgress size={15} /> : '저장'}
        </SubmitButton>
        {error && <ErrorSpan>{error}</ErrorSpan>}
      </Footer>
    </MainDiv>
  );
};

export default SharedspaceManagerMain;

const MainDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 85%;
  color: var(--white);
  padding: 20px;
`;
const ErrorSpan = styled.span`
  font-size: 18px;
  color: var(--red);
`;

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

const TransferOwnerSection = styled.section`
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