import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { sessionsService } from "@/services/sessions.service";

const key = ["auth", "sessions"] as const;

export function useSessions() {
  return useQuery({
    queryKey: key,
    queryFn: ({ signal }) => sessionsService.list(signal),
  });
}

export function useRevokeSession() {
  const client = useQueryClient();

  return useMutation({
    retry: false,
    mutationFn: (id: string) => sessionsService.revoke(id),
    onSettled: () => client.invalidateQueries({ queryKey: key }),
  });
}

export function useRevokeOtherSessions() {
  const client = useQueryClient();

  return useMutation({
    retry: false,
    mutationFn: () => sessionsService.revokeOthers(),
    onSettled: () => client.invalidateQueries({ queryKey: key }),
  });
}
