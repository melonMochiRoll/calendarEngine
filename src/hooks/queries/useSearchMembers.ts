import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { searchMembers } from "Src/api/sharedspacesApi";
import { SEARCH_MEMBERS_KEY } from "Src/constants/queryKeys";
import { handleRetry } from "Src/lib/utilFunction";

export function useSearchMembers(query: string) {
  const { SharedspaceId: _SharedspaceId } = useParams();
  
  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError,
  } = useSuspenseInfiniteQuery({
    queryKey: [SEARCH_MEMBERS_KEY, _SharedspaceId, query],
    queryFn: () => searchMembers(_SharedspaceId, query),
    initialPageParam: '',
    getNextPageParam: (lastPage) => lastPage.hasMoreData ? lastPage.members[lastPage.members.length-1].id : undefined,
    refetchOnWindowFocus: false,
    retry: (failureCount, error) => handleRetry([ 400, 401, 403, 404 ], failureCount, error),
  });

  return {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError,
  } as const;
}