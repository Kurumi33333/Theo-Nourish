import { SegmentedControl } from "@expo/ui/community/segmented-control";
export function PeriodControl({
  value,
  change,
}: {
  value: string;
  change: (v: string) => void;
}) {
  const options = ["日", "周", "月"];
  return (
    <SegmentedControl
      values={options}
      selectedIndex={options.indexOf(value)}
      onValueChange={change}
      tintColor="#cbd4aa"
    />
  );
}
