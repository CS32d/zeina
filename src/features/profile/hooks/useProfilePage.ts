import { useState } from "react";

import { useProfileQuery } from "@/features/profile/hooks";

export function useProfilePage(userId: number, revision: number) {
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");
  const query = useProfileQuery(userId, revision);

  return { editing, setEditing, notice, setNotice, query };
}
