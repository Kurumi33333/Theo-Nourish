import { NativeTabs } from "expo-router/native-tabs";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1 } } });

// NativeTabs uses the iOS system tab host, not the React Navigation JS tab bar.
// Each route hosts real SwiftUI content via Screen.ios.tsx.
export default function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="auto" />
      <NativeTabs tintColor="#104b2b">
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Icon sf={{ default: "sun.max", selected: "sun.max.fill" }} />
          <NativeTabs.Trigger.Label>今日</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="discover">
          <NativeTabs.Trigger.Icon sf={{ default: "leaf", selected: "leaf.fill" }} />
          <NativeTabs.Trigger.Label>推荐</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="journal">
          <NativeTabs.Trigger.Icon sf={{ default: "book", selected: "book.fill" }} />
          <NativeTabs.Trigger.Label>记录</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="analysis">
          <NativeTabs.Trigger.Icon sf="chart.bar.xaxis" />
          <NativeTabs.Trigger.Label>分析</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="me">
          <NativeTabs.Trigger.Icon sf={{ default: "person.crop.circle", selected: "person.crop.circle.fill" }} />
          <NativeTabs.Trigger.Label>我的</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </QueryClientProvider>
  );
}
