import React, { FC, Suspense, useEffect } from 'react';
import styled from '@emotion/styled';
import { Outlet, useLocation } from 'react-router-dom';
import TodoContainer from 'Containers/TodoContainer';
import Sidebar from 'Src/layouts/Sidebar';
import SharedspaceHeader from 'Src/layouts/SharedspaceHeader';
import SkeletonHeader from 'Src/components/async/skeleton/SkeletonHeader';
import { ErrorBoundary } from 'react-error-boundary';
import CommonFallback from 'Src/components/async/fallbackUI/CommonFallback';
import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from 'Src/hooks/reduxHooks';
import { setTodoTime } from 'Src/features/todoTimeSlice';
import SharedspaceMemberContainer from 'Src/containers/SharedspaceMemberContainer';

interface SharedspacesLayoutProps {};

const SharedspacesLayout: FC<SharedspacesLayoutProps> = ({}) => {
  const location = useLocation();
  const { reset } = useQueryErrorResetBoundary();
  const dispatch = useAppDispatch();
  const { todoTime } = useAppSelector(state => state.todoTime);

  useEffect(() => {
    return () => {
      dispatch(setTodoTime(''));
    };
  }, []);

  return (
    <Block>
      <PageWrapper>
        <Suspense fallback={<SkeletonHeader />}>
          <SharedspaceHeader />
        </Suspense>
        <ContentWrapper>
          <Sidebar />
          <ErrorBoundary
            onReset={reset}
            resetKeys={[location.pathname]}
            fallbackRender={(props) => <CommonFallback errorProps={props} />}>
            <Outlet />
          </ErrorBoundary>
          <RightAside>
            {todoTime ?
              <TodoContainer todoTime={todoTime} />
              :
              <SharedspaceMemberContainer />
            }
          </RightAside>
        </ContentWrapper>
      </PageWrapper>
    </Block>
  );
};

export default SharedspacesLayout;

const Block = styled.div`
  display: flex;
`;

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  background-color: var(--black);
  overflow: hidden;
`;

const ContentWrapper = styled.div`
  display: flex;
  height: 95%;
`;

const RightAside = styled.aside`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 450px;
  height: 100%;
  padding: 20px 10px 0 10px;
  border: 1px solid var(--light-gray);
  background-color: var(--dark-gray);
  overflow: hidden;
`;