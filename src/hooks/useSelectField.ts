import { useId, useRef, useState } from "react";

import type { SelectOption } from "@/components/ui/SelectField";

export function useSelectField({ options, value }: { options: readonly SelectOption[]; value: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find(
    (option) => option.value === value
  );

  return { open, setOpen, id, triggerRef, selected };
}
