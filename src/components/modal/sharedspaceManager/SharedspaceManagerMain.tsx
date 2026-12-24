import React, { FC, useState } from 'react';
import styled from '@emotion/styled';
import { CircularProgress } from '@mui/material';
import SharedspaceSettingsForm from './SharedspaceSettingsForm';
import TransferOwnerSection from './TransferOwnerSection';

interface SharedspaceManagerMainProps {};

const SharedspaceManagerMain: FC<SharedspaceManagerMainProps> = ({}) => {
  const [ isLoading, setIsLoading ] = useState(false);
  const [ error, setError ] = useState('');

  const formId = 'settings-form';

  return (
    <MainDiv>
      <SharedspaceSettingsForm
        formId={formId}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        setError={setError} />
      <TransferOwnerSection
        isLoading={isLoading} 
        setIsLoading={setIsLoading}
        setError={setError} />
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