import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/auth.store";

/** GET /auth/profile, guarded against session changes, synced into the auth store. */
export function useProfileQuery(userId: number, revision: number) {
  const query = useQuery({
    queryKey: ["profile", userId, revision],
    queryFn: async ({ signal }) => {
      const profile = await authService.profile(signal);

      if (
        profile.id !== userId ||
        profile.role !== "CUSTOMER" ||
        useAuthStore.getState().revision !== revision
      ) {
        throw new Error("Session changed");
      }

      return profile;
    },
    retry: false,
    gcTime: 0,
    staleTime: 0,
  });

  useEffect(() => {
    const profile = query.data;

    if (!profile || query.isError) return;

    const state = useAuthStore.getState();

    if (state.revision !== revision || state.user?.id !== profile.id) return;

    useAuthStore.setState({
      user: {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        role: profile.role,
      },
    });
  }, [query.data, query.isError, revision]);

  return query;
}
