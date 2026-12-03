import React, { FC, ReactNode } from 'react';
import styled from '@emotion/styled';

interface NavButtonProps {
  children: ReactNode,
  onClick: () => void,
  onContextMenu?: (e?: any) => void,
  active?: boolean,
};

const NavButton: FC<NavButtonProps> = ({
  children,
  onClick,
  onContextMenu,
  active,
}) => {
  return (
    <Button
      onClick={onClick}
      onContextMenu={onContextMenu}
      active={active}>
      {children}
    </Button>
  );
};

export default NavButton;

const Button = styled.div<{ active?: boolean }>`
  display: flex;
  align-items: center;
  height: 35px;
  padding: 5px 10px;
  color: ${({ active }) => active ? 'var(--white)' : 'var(--gray-5)'};
  border-radius: 8px;
  cursor: pointer;
  ${({ active }) => active ? 'background-color: rgba(255, 255, 255, 0.1);' : ''}

  svg {
    margin-right: 10px;
  }

  span {
    font-size: 16px;
    font-weight: 600;
    text-align: center;
  }

  &:hover {
    color: var(--white);
    background-color: rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 1024px) {
    justify-content: center;

    svg {
      margin-right: 0;
    }

    span {
      display: none;
    }
  }
`;