import React, { FC, useState } from 'react';
import styled from '@emotion/styled';
import { useSharedspace } from 'Hooks/queries/useSharedspace';
import { transferSharedspaceOwner, updateSharedspaceSettings } from 'Api/sharedspacesApi';
import { useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { GET_SHAREDSPACE_KEY } from 'Constants/queryKeys';
import { waitingMessage } from 'Constants/notices';
import ShieldIcon from '@mui/icons-material/VerifiedUser';
import { CircularProgress } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import useInput from 'Src/hooks/utils/useInput';
import { useAppDispatch } from 'Src/hooks/reduxHooks';
import { closeModal, openModal } from 'Src/features/modalSlice';
import TransferIcon from '@mui/icons-material/WifiProtectedSetup';
import { ModalName, TSearchUser } from 'Src/typings/types';

interface SharedspaceManagerMainProps {};

const SharedspaceManagerMain: FC<SharedspaceManagerMainProps> = ({}) => {
  const { SharedspaceId } = useParams();
  const qc = useQueryClient();
  const dispatch = useAppDispatch();
  const [ isLoading, setIsLoading ] = useState(false);
  const [ error, setError ] = useState('');

  const { data: spaceData } = useSharedspace();
  const [ localName, onChangelocalName ] = useInput(spaceData.name);
  const [ localPrivate, setlocalPrivate ] = useState(spaceData.private);

  const [ targetOwner, setTargetOwner ] = useState<Pick<TSearchUser, 'id' | 'email' | 'nickname'> | null>(null);

  const onSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
    values: { name: string, private: boolean },
  ) => {
    e.preventDefault();
    setIsLoading(true);

    const name = (values.name ?? '').trim();

    if (name.length < 2 && 30 < name.length) {
      return setError('스페이스 이름은 2자에서 30자 사이여야 합니다.');
    }

    const changes: { name?: string, private?: boolean } = {};
    if (spaceData.name !== values.name) changes.name = name;
    if (spaceData.private !== values.private) changes.private = values.private;

    try {
      await updateSharedspaceSettings(spaceData.id, changes);
      await qc.refetchQueries({ queryKey: [GET_SHAREDSPACE_KEY, SharedspaceId] });
      dispatch(closeModal());
    } catch (err) {
      setError(waitingMessage);
    } finally {
      setIsLoading(false);
    }
  };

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

  return (
    <Form onSubmit={(e) => onSubmit(e, { name: localName, private: localPrivate })} noValidate>
      <EditorSection>
        <Label htmlFor='space-name'>
          <EditIcon fontSize='large' sx={{ marginRight: '15px' }}/>
          <Title>스페이스 이름 변경</Title>
          {spaceData.name !== localName && <Notifier>*</Notifier>}
        </Label>
        <InputDiv>
          <Input
            id='space-name'
            type='text'
            value={localName}
            onChange={onChangelocalName} />
        </InputDiv>
      </EditorSection>
      <PrivateSection>
        <Label htmlFor='space-private'>
          <ShieldIcon fontSize='large' sx={{ marginRight: '15px' }}/>
          <Title>액세스 권한 설정</Title>
          {spaceData.private !== localPrivate && <Notifier>*</Notifier>}
        </Label>
        <InputDiv>
          <Span>이 스페이스를</Span>
          <Select id='space-private' onChange={(e) => setlocalPrivate(Boolean(+e.target.value))}>
            <option value='1' selected={spaceData.private}>권한이 있는 유저</option>
            <option value='0' selected={!spaceData.private}>모든 유저</option>
          </Select>
          <Span>가 접근하도록 합니다.</Span>
        </InputDiv>
      </PrivateSection>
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
        <SubmitButton type='submit' disabled={isLoading}>
          {isLoading ? <CircularProgress size={15} /> : '저장'}
        </SubmitButton>
        {error && <ErrorSpan>{error}</ErrorSpan>}
      </Footer>
    </Form>
  );
};

export default SharedspaceManagerMain;

const Form = styled.form`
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

const PrivateSection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 20px 0;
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

const EditorSection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 20px 0;
`;

const Input = styled.input`
  width: 300px;
  padding: 10px 20px;
  color: var(--white);
  font-size: 24px;
  background-color: var(--black);
  border: none;
  border-bottom: 1px solid var(--light-gray);
  outline: none;
`;

const Select = styled.select`
  width: 220px;
  color: var(--white);
  font-size: 20px;
  padding: 10px;
  border: none;
  border-bottom: 1px solid var(--white);
  background-color: transparent;
  outline: none;

  option {
    color: var(--white);
    background-color: var(--black);
  }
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

const Notifier = styled.span`
  color: var(--orange);
  font-size: 20px;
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