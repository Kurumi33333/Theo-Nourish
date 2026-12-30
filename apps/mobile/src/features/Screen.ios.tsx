import { useState } from "react";
import { router } from "expo-router";
import * as Updates from "expo-updates";
import {
  Button, DatePicker, DisclosureGroup, Form, Host, HStack, Image, Label,
  LabeledContent, List, NavigationStack, Picker, Section, Spacer, Text,
  TextField, VStack, useNativeState,
} from "@expo/ui/swift-ui";
import {
  accessibilityLabel, buttonStyle, controlSize, datePickerStyle, disabled, font,
  foregroundStyle, listStyle, navigationTitle, pickerStyle, tag, tint,
} from "@expo/ui/swift-ui/modifiers";
import { useDraft } from "./draft";
import { foods } from "./food-notes";
import type { Section as RouteSection } from "./sections";

const green = "#104b2b";
const secondary = foregroundStyle({ type: "hierarchical", style: "secondary" });
const caption = [font({ textStyle: "footnote" }), secondary];
const primary = [buttonStyle("borderedProminent"), controlSize("large"), tint(green)];
const meals = ["早餐", "午餐", "晚餐", "加餐"] as const;

function Today() {
  const { meal, note, setMeal } = useDraft();
  const now = new Date();
  const date = new Intl.DateTimeFormat("zh-CN", {
    month: "long", day: "numeric", weekday: "long",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  }).format(now);
  return (
    <List modifiers={[navigationTitle("今天"), listStyle("insetGrouped")]}>
      <Section>
        <VStack alignment="leading" spacing={9}>
          <Text modifiers={caption}>{date} · 预览版</Text>
          <Text modifiers={[font({ textStyle: "headline" })]}>今日营养目标</Text>
          <Text modifiers={[font({ textStyle: "largeTitle", weight: "bold" })]}>—</Text>
          <Text modifiers={caption}>尚未设置目标</Text>
        </VStack>
      </Section>
      <Section title="我的餐次">
        {meals.slice(0, 3).map(m => (
          <Button key={m} onPress={() => { setMeal(m); router.navigate("/journal"); }}>
            <HStack spacing={12}>
              <Image systemName={m === "早餐" ? "sunrise" : m === "午餐" ? "sun.max" : "moon.stars"} color={green} />
              <VStack alignment="leading" spacing={3}>
                <Text>{m}</Text>
                <Text modifiers={caption}>{meal === m && note ? "本次草稿" : "未记录"}</Text>
              </VStack>
              <Spacer />
              <Image systemName="chevron.right" modifiers={[secondary]} />
            </HStack>
          </Button>
        ))}
      </Section>
      <Section>
        <Button label="记录一餐" systemImage="plus" onPress={() => router.navigate("/journal")} modifiers={primary} />
      </Section>
    </List>
  );
}
function Discover() {
  const [selected, setSelected] = useState<string>(foods[0][0]);
  const food = foods.find(f => f[0] === selected) ?? foods[0];
  return (
    <List modifiers={[navigationTitle("发现食材"), listStyle("insetGrouped")]}>
      <Section>
        <VStack alignment="leading" spacing={10}>
          <Label title="当季食材笔记" systemImage="leaf" modifiers={[font({ textStyle: "headline" })]} />
          <Text modifiers={[font({ textStyle: "title2", weight: "semibold" })]}>{food[0]}</Text>
          <Text modifiers={[secondary]}>{food[1]}</Text>
        </VStack>
      </Section>
      <Section title="选择食材" footer={<Text>食材笔记 · 非个性化推荐</Text>}>
        <Picker label="食材" selection={selected} onSelectionChange={setSelected} modifiers={[pickerStyle("inline"), tint(green)]}>
          {foods.map(f => <Text key={f[0]} modifiers={[tag(f[0])]}>{f[0]}</Text>)}
        </Picker>
      </Section>
    </List>
  );
}
function Journal() {
  const { meal, note, setMeal, setNote, clear } = useDraft();
  const text = useNativeState(note);
  return (
    <Form modifiers={[navigationTitle("记录一餐")]}>
      <Section title="餐次">
        <Picker label="餐次" selection={meal} onSelectionChange={setMeal} modifiers={[pickerStyle("segmented"), tint(green)]}>
          {meals.map(m => <Text key={m} modifiers={[tag(m)]}>{m}</Text>)}
        </Picker>
      </Section>
      <Section title="临时草稿" footer={<Text>{note.length}/300 · 只在本次打开时保留，不会上传或保存。</Text>}>
        <TextField
          text={text}
          onTextChange={setNote}
          axis="vertical"
          maxLength={300}
          placeholder="这一餐吃了什么？"
          modifiers={[accessibilityLabel("当前餐次的临时笔记")]}
        />
        <Button label="清空草稿" role="destructive" onPress={() => { clear(); text.set(""); }} />
      </Section>
      <Section>
        <Button label="返回今日" systemImage="arrow.left" onPress={() => router.navigate("/")} modifiers={primary} />
      </Section>
    </Form>
  );
}
function Analysis() {
  const [period, setPeriod] = useState("周");
  const [date, setDate] = useState(() => new Date());
  return (
    <List modifiers={[navigationTitle("饮食趋势"), listStyle("insetGrouped")]}>
      <Section>
        <Picker label="统计周期" selection={period} onSelectionChange={setPeriod} modifiers={[pickerStyle("segmented"), tint(green)]}>
          {["日", "周", "月"].map(p => <Text key={p} modifiers={[tag(p)]}>{p}</Text>)}
        </Picker>
        <DatePicker title="查看日期" selection={date} onDateChange={setDate} displayedComponents={["date"]} modifiers={[datePickerStyle("compact"), tint(green)]} />
      </Section>
      <Section footer={<Text>没有记录不代表零摄入。</Text>}>
        <VStack spacing={10}>
          <Image systemName="chart.bar.xaxis" size={34} modifiers={[secondary]} />
          <Text modifiers={[font({ textStyle:"title2", weight:"semibold" })]}>尚无已保存记录</Text>
          <Text modifiers={caption}>这一{period}暂无可分析的饮食数据。</Text>
          <Button label="记录一餐" onPress={() => router.navigate("/journal")} modifiers={primary} />
        </VStack>
      </Section>
    </List>
  );
}
function PreviewUpdate() {
  const note = useDraft(s => s.note);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const { isUpdatePending } = Updates.useUpdates();
  async function refresh() {
    if (!Updates.isEnabled || busy || note) return;
    setBusy(true);
    setStatus("正在检查更新…");
    try {
      if (!isUpdatePending) {
        const result = await Updates.checkForUpdateAsync();
        if (!result.isAvailable) {
          setStatus("已是最新预览。");
          return;
        }
        setStatus("下载更新中…");
        const fetched = await Updates.fetchUpdateAsync();
        if (!fetched.isNew) {
          setStatus("没有可安装的新版本。");
          return;
        }
      }
      setStatus("正在重新打开…");
      await Updates.reloadAsync();
    } catch {
      setStatus("更新未完成，当前预览仍可使用。");
    } finally {
      setBusy(false);
    }
  }
  const build = Updates.isEmbeddedLaunch ? "内置版本" : "远程更新";
  return (
    <Section title="预览版本" footer={<Text>{note ? "请先清空临时草稿，再更新。重新打开会清除内存草稿。" : status || "更新只会下载此项目的界面资源。"}</Text>}>
      <LabeledContent label={build}>
        <Text modifiers={caption}>{Updates.updateId?.slice(0, 8) ?? "本地"}</Text>
      </LabeledContent>
      <Button label={busy ? "检查中…" : isUpdatePending ? "应用已下载更新" : "检查并更新"}
        systemImage="arrow.clockwise"
        onPress={refresh}
        modifiers={[disabled(!Updates.isEnabled || busy || !!note)]} />
    </Section>
  );
}

function Profile() {
  return (
    <List modifiers={[navigationTitle("我的"), listStyle("insetGrouped")]}>
      <Section>
        <HStack spacing={14}>
          <Image systemName="person.crop.circle" size={44} color={green} />
          <VStack alignment="leading" spacing={4}>
            <Text modifiers={[font({ textStyle: "title2", weight: "semibold" })]}>访客</Text>
            <Text modifiers={caption}>本地预览 · 未登录</Text>
          </VStack>
        </HStack>
      </Section>
      <PreviewUpdate />
      <Section title="隐私与数据">
        <LabeledContent label="数据存储"><Text modifiers={[secondary]}>仅内存</Text></LabeledContent>
        <DisclosureGroup label="隐私说明">
          <Text modifiers={[secondary]}>草稿只在内存中保留。关闭或重新载入会清除。不会上传照片、调用 AI 或建立健康档案。</Text>
        </DisclosureGroup>
      </Section>
    </List>
  );
}

// Host is only the native bridge. All visible screen controls and layouts under
// it are actual SwiftUI views, not React Native View/Pressable lookalikes.
export function Screen({ section }: { section: RouteSection }) {
  const Page = { today: Today, discover: Discover, journal: Journal, analysis: Analysis, me: Profile }[section];
  return (
    <Host style={{ flex: 1 }}>
      <NavigationStack modifiers={[tint(green)]}>
        <Page />
      </NavigationStack>
    </Host>
  );
}
