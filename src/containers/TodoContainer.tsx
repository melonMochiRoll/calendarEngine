import React, { FC, Suspense } from 'react';
import styled from '@emotion/styled';
import TodoList from 'Components/todo/TodoList';
import TodoHeader from 'Components/todo/TodoHeader';
import LoadingCircular from 'Src/components/async/skeleton/LoadingCircular';
import { ErrorBoundary } from 'react-error-boundary';
import TodoFallback from 'Src/components/async/fallbackUI/TodoFallback';
import { useLocation } from 'react-router-dom';
import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import CloseIcon from '@mui/icons-material/CloseRounded';
import { useAppDispatch } from 'Src/hooks/reduxHooks';
import { setTodoTime } from 'Src/features/todoTimeSlice';

interface TodoContainerProps {
  todoTime: string,
};

const TodoContainer: FC<TodoContainerProps> = ({ todoTime }) => {
  const location = useLocation();
  const { reset } = useQueryErrorResetBoundary();
  const dispatch = useAppDispatch();

  const [ year, month, date ] = todoTime.split('-');
  
  return (
    <Block>
      <Buttons>
        <CloseIcon
          onClick={() => dispatch(setTodoTime(''))}
          fontSize='large'
          sx={CloseIconInlineStyle} />
      </Buttons>
      <Title>{`${year}년 ${month}월 ${date}일`}</Title>
      <ErrorBoundary
        onReset={reset}
        resetKeys={[location.pathname]}
        fallbackRender={(props) => <TodoFallback errorProps={props} />}>
        <Suspense fallback={<LoadingCircular />}>
          <TodoHeader />
          <TodoList />
        </Suspense>
      </ErrorBoundary>
    </Block>
  );
};

export default TodoContainer;

const Block = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0 10px;
`;

const Buttons = styled.div`
  width: 100%;
`;

const CloseIconInlineStyle = {
  color: 'var(--white)',
  cursor: 'pointer',
};

const Title = styled.h1`
  font-size: 46px;
  font-weight: 800;
  color: var(--white);
  margin-top: 0px;
  margin-bottom: 10px;
`;