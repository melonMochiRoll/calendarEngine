import React, { FC, useState } from 'react';
import styled from '@emotion/styled';
import { useSharedspace } from 'Hooks/queries/useSharedspace';
import { updateSharedspaceName, updateSharedspacePrivate } from 'Api/sharedspacesApi';
import { useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { GET_SHAREDSPACE_KEY } from 'Constants/queryKeys';
import { muiMenuDarkModeSx, waitingMessage } from 'Constants/notices';
import ShieldIcon from '@mui/icons-material/VerifiedUser';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import useMenu from 'Hooks/utils/useMenu';
import { CircularProgress, Menu, MenuItem } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import useInput from 'Src/hooks/utils/useInput';

interface SharedspaceManagerMainProps {};

const SharedspaceManagerMain: FC<SharedspaceManagerMainProps> = ({}) => {
  const { SharedspaceId } = useParams();
  const qc = useQueryClient();
  const [ isLoading, setIsLoading ] = useState(false);

  const { data: spaceData } = useSharedspace();
  const [ spaceName, onChangeSpaceName ] = useInput(spaceData.name);
  const [ error, setError ] = useState('');

  const {
    anchorEl,
    open,
    onOpen,
    onClose,
  } = useMenu();

  const handleUpdateSharedspaceName = async (e: React.FormEvent<HTMLFormElement>, spaceName: string) => {
    e.preventDefault();

    try {
      await updateSharedspaceName(spaceName, spaceData.id);
      await qc.refetchQueries({ queryKey: [GET_SHAREDSPACE_KEY, SharedspaceId] });
    } catch (err) {
      setError(waitingMessage);
    }
  };

  const handleUpdateSharedspacePrivate = async (e: React.MouseEvent<HTMLLIElement, MouseEvent>, Private: boolean) => {
    if (!SharedspaceId) return;
    onClose(e);

    try {
      await updateSharedspacePrivate(SharedspaceId, Private);
      await qc.refetchQueries({ queryKey: [GET_SHAREDSPACE_KEY, SharedspaceId] });
    } catch (err) {
      setError(waitingMessage);
    }
  };

  return (
    <Main>
      <EditorDiv>
        <Top>
          <EditIcon fontSize='large' sx={{ marginRight: '15px' }}/>
          <Title>스페이스 이름 변경</Title>
        </Top>
        <Bottom>
          <form onSubmit={(e) => handleUpdateSharedspaceName(e, spaceName)}>
            <Input
              type='text'
              value={spaceName}
              onChange={onChangeSpaceName} />
          </form>
        </Bottom>
      </EditorDiv>
      <PrivateDiv>
        <Top>
          <ShieldIcon fontSize='large' sx={{ marginRight: '15px' }}/>
          <Title>액세스 권한 설정</Title>
        </Top>
        <Bottom>
          <Span>이 스페이스를</Span>
          {isLoading ?
            <CircularProgress size={30} />
            :
            <PrivateSwitch
              onClick={onOpen}
              disabled={isLoading}>
              {spaceData.private ? '권한이 있는 유저' : '모든 유저'}
              <ArrowDropDownIcon fontSize='large' />
            </PrivateSwitch>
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
              sx={{ ...muiMenuDarkModeSx, marginTop: '10px' }}>
              {
                <MenuItem
                  onClick={(e) => handleUpdateSharedspacePrivate(e, !spaceData.private)}
                  sx={{ fontSize: '20px', fontWeight: '500' }}>
                  <span>{!spaceData.private ? '권한이 있는 유저' : '모든 유저'}</span>
                </MenuItem>
              }
            </Menu>
          }
          <Span>가 접근하도록 합니다.</Span>
        </Bottom>
      </PrivateDiv>
      {error && <ErrorSpan>{error}</ErrorSpan>}
    </Main>
  );
};

export default SharedspaceManagerMain;

const Main = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 85%;
  color: var(--white);
  padding: 20px 10px;
`;

const ErrorSpan = styled.span`
  font-size: 16px;
  color: var(--red);
`;

const PrivateDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 20px 0;
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  padding: 0 15px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 500;
`;

const Bottom = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 15px;
`;

const PrivateSwitch = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 220px;
  font-size: 24px;
  font-weight: 500;
  padding-bottom: 2px;
  border: none;
  border-bottom: 1px solid var(--white);
  background-color: transparent;
  cursor: pointer;
`;

const Span = styled.span`
  font-size: 22px;
`;

const EditorDiv = styled.div`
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