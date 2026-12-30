import { Pressable, Text, View } from "react-native";
export function PeriodControl({
  value,
  change,
}: {
  value: string;
  change: (v: string) => void;
}) {
  return (
    <View style={{ flexDirection: "row", gap: 9 }}>
      {["日", "周", "月"].map((v) => (
        <Pressable
          key={v}
          accessibilityRole="button"
          accessibilityState={{ selected: v === value }}
          onPress={() => change(v)}
          style={{
            paddingHorizontal: 20,
            minHeight: 44,
            justifyContent: "center",
            borderRadius: 28,
            backgroundColor: v === value ? "#104b2b" : "#eaf1e8",
          }}
        >
          <Text style={{ color: v === value ? "white" : "#181e19" }}>{v}</Text>
        </Pressable>
      ))}
    </View>
  );
}
