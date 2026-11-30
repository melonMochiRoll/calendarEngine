import React, { FC, Suspense } from 'react';
import styled from '@emotion/styled';
import { ErrorBoundary } from 'react-error-boundary';
import LoadingCircular from 'Src/components/async/skeleton/LoadingCircular';
import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import TodoFallback from 'Src/components/async/fallbackUI/TodoFallback';
import SharedspaceMemberList from 'Src/components/sharedspace/SharedspaceMemberList';

const SharedspaceMemberContainer: FC = () => {
  const { reset } = useQueryErrorResetBoundary();
  
  return (
    <ErrorBoundary
      onReset={reset}
      resetKeys={[location.pathname]}
      fallbackRender={(props) => <TodoFallback errorProps={props} />}>
      <Suspense fallback={<LoadingCircular />}>
        <SharedspaceMemberList />
      </Suspense>
    </ErrorBoundary>
  );
};

export default SharedspaceMemberContainer;