import { Tabs } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { useWindowDimensions } from "react-native";
import { Icon } from "../src/components/Icon";
import { sections, type Section } from "../src/features/sections";
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});
export default function Layout() {
  const wide = useWindowDimensions().width >= 760;
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarPosition: wide ? "left" : "bottom",
          tabBarLabelPosition: wide ? "beside-icon" : "below-icon",
          tabBarActiveTintColor: "#104b2b",
          tabBarActiveBackgroundColor: wide ? "#eaf1e8" : "transparent",
          tabBarInactiveTintColor: "#69736a",
          tabBarStyle: {
            backgroundColor: "#fcfdfb",
            borderColor: "transparent", borderTopWidth: 0, borderRightWidth: 0, elevation: 0,
            ...(wide
              ? { width: 132, minWidth: 132, maxWidth: 132, paddingTop: 34 }
              : { height: 72, paddingTop: 6, paddingBottom: 10 }),
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
        }}
      >
        {(Object.keys(sections) as Section[]).map((key) => (
          <Tabs.Screen
            key={key}
            name={key === "today" ? "index" : key}
            options={{
              title: sections[key].title,
              tabBarIcon: ({ color }) => (
                <Icon
                  name={sections[key].icon}
                  color={typeof color === "string" ? color : "#3e4c38"}
                />
              ),
            }}
          />
        ))}
      </Tabs>
    </QueryClientProvider>
  );
}
