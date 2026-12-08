import { Input } from "@/components/ui";

export interface PriceRangeFilterProps {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
}

export function PriceRangeFilter({
  from,
  to,
  onFromChange,
  onToChange,
}: PriceRangeFilterProps) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-base font-bold text-black">السعر</h3>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        <Input
          label="من"
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="100"
          value={from}
          onChange={(event) => onFromChange(event.target.value)}
        />

        <Input
          label="الى"
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="200"
          value={to}
          onChange={(event) => onToChange(event.target.value)}
        />
      </div>
    </div>
  );
}
