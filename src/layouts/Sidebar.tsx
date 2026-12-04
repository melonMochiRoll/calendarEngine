import React, { FC, Suspense } from 'react';
import styled from '@emotion/styled';
import DynamicMenus from 'Src/components/layouts/DynamicMenus';
import SkeletonMenus from 'Src/components/async/skeleton/SkeletonMenus';
import HomeIcon from '@mui/icons-material/Home';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { PATHS } from 'Constants/paths';
import CalendarIcon from '@mui/icons-material/CalendarMonth';
import NavButton from 'Src/components/layouts/NavButton';

const Sidebar: FC = () => {
  const navigate = useNavigate();
  const { SharedspaceId } = useParams();
  const location = useLocation();
  const pageName = location.pathname.split('/')[2];

  return (
    <Nav>
      <Suspense fallback={<SkeletonMenus length={3} />}>
        <NavButton onClick={() => navigate(PATHS.HOME)}>
          <HomeIcon />
          <span>홈으로</span>
        </NavButton>
        <NavButton
          active={pageName === 'view'}
          onClick={() => navigate(`${PATHS.SHAREDSPACE_VIEW}/${SharedspaceId}`)}>
          <CalendarIcon />
          <span>캘린더</span>
        </NavButton>
        <DynamicMenus />
      </Suspense>
    </Nav>
  );
};

export default Sidebar;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 300px;
  height: 100%;
  padding: 10px;
  border-right: 2px solid var(--black);
  background-color: var(--dark-gray);
  gap: 10px;
  z-index: 1;

  @media (max-width: 1024px) {
    width: 50px;
  }
`;