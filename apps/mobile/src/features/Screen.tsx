import { useState } from "react";
import { router } from "expo-router";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Artwork } from "../components/Artwork";
import { Icon } from "../components/Icon";
import { PeriodControl } from "../components/PeriodControl";
import { useDraft } from "./draft";
import type { Section } from "./sections";
const C = {
  paper: "#f8f6ed",
  ink: "#283828",
  sage: "#71775d",
  stroke: "#d9d9c8",
  green: "#334e3b",
  light: "#eeeedf",
};
const serif = Platform.select({
  ios: "Georgia",
  android: "serif",
  default: 'Georgia, "Noto Serif CJK SC", serif',
});
const heading = {
  today: ["今日食札", "留意每一餐，也留意自己的节奏。"],
  discover: ["当季灵感", "翻开一页，看看这一季的食材。"],
  journal: ["饮食手记", "把这一餐记在这里。"],
  analysis: ["回看日常", "用长一点的时间，看待每一天。"],
  me: ["我的空间", "关于这本手记，以及你留下的内容。"],
} as const;
const ingredients = [
  {
    name: "西洋梨",
    en: "Pyrus",
    tag: "果实",
    text: "果实从枝头垂落，略带颗粒的果肉藏在薄薄的表皮下。",
  },
  {
    name: "燕麦",
    en: "Avena",
    tag: "谷物",
    text: "一穗谷粒，可以成为晨间温热的一碗。",
  },
  {
    name: "菠菜",
    en: "Spinacia",
    tag: "绿叶",
    text: "薄叶与嫩茎有不同的口感，是厨房里容易辨认的一抹绿。",
  },
];
function Eyebrow({
  children,
  light = false,
}: {
  children: string;
  light?: boolean;
}) {
  return (
    <Text style={[s.eyebrow, light && { color: "#dde0b7" }]}>{children}</Text>
  );
}
function Chip({
  value,
  on,
  press,
}: {
  value: string;
  on: boolean;
  press: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      onPress={press}
      style={[s.chip, on && s.chipOn]}
    >
      <Text style={{ color: on ? "#fff" : C.ink, fontSize: 14 }}>{value}</Text>
    </Pressable>
  );
}
function SectionHead({ title, meta }: { title: string; meta: string }) {
  return (
    <View style={s.between}>
      <Text style={s.sub}>{title}</Text>
      <Text style={s.mini}>{meta}</Text>
    </View>
  );
}
export function Screen({ section }: { section: Section }) {
  const { width } = useWindowDimensions();
  const wide = width >= 760;
  const [period, setPeriod] = useState("周");
  const [item, setItem] = useState(0);
  const [privacy, setPrivacy] = useState(false);
  const { meal, note, setMeal, setNote, clear } = useDraft();
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const date = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: zone,
  }).format(new Date());
  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[s.scroll, wide && s.wide]}
      >
        <View style={[s.between, s.mast]}>
          <View style={s.row}>
            <View style={s.mark}>
              <Icon name="sprig" size={20} color="#f5f3dc" />
            </View>
            <Text style={s.wordmark}>Nourish</Text>
            <Text style={s.brandCN}>禾记</Text>
          </View>
          <Text style={s.preview}>界面预览</Text>
        </View>
        <View style={s.lead}>
          <Eyebrow>
            {"FIELD NOTES   /   " +
              {
                today: "01",
                discover: "02",
                journal: "03",
                analysis: "04",
                me: "05",
              }[section]}
          </Eyebrow>
          <Text accessibilityRole="header" style={s.title}>
            {heading[section][0]}
          </Text>
          <Text style={s.dek}>{heading[section][1]}</Text>
        </View>
        {section === "today" && (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="打开西洋梨食材笔记"
              onPress={() => router.navigate("/discover")}
              style={[s.hero, { minHeight: wide ? 235 : 213 }]}
            >
              <View style={s.heroCopy}>
                <Eyebrow light>BOTANICAL STUDY Nº 01</Eyebrow>
                <Text style={s.heroTitle}>一颗梨的{"\n"}季节。</Text>
                <Text style={s.heroLink}>翻阅食材笔记 ↗</Text>
              </View>
              <View pointerEvents="none" style={s.art}>
                <Artwork size={wide ? 235 : 168} />
              </View>
            </Pressable>
            <View style={s.summary}><Text style={s.summaryTitle}>今日概览</Text><Text style={s.mini}>营养目标尚未设置</Text></View>
            <View style={[s.lower, wide && s.columns]}>
              <View style={s.col}>
                <SectionHead title="我的餐次" meta={date} />
                {["早餐", "午餐", "晚餐"].map((m, i) => (
                  <Pressable
                    accessibilityRole="button"
                    key={m}
                    style={s.line}
                    onPress={() => {
                      setMeal(m);
                      router.navigate("/journal");
                    }}
                  >
                    <Text style={s.number}>0{i + 1}</Text>
                    <Text style={s.lineTitle}>{m}</Text>
                    <Text style={s.status}>
                      {meal === m && note ? "本次草稿" : "未记录"}
                    </Text>
                    <Icon name="arrow" size={15} />
                  </Pressable>
                ))}
              </View>
              {wide && (
                <View style={[s.col, s.side]}>
                  <Eyebrow>NOTE TO SELF</Eyebrow>
                  <Text style={s.quote}>好好吃饭，{"\n"}从一笔开始。</Text>
                  <Text style={s.dek}>食札不打分，也不评判。</Text>
                </View>
              )}
            </View>
          </>
        )}
        {section === "discover" && (
          <>
            <View style={[s.feature, s.row]}>
              <View style={s.col}>
                <Eyebrow>HERBARIUM / 01</Eyebrow>
                <Text style={s.sub}>三种食材，一本小志。</Text>
                <Text style={s.dek}>原创食材笔记，不是个性化推荐。</Text>
              </View>
              <Artwork size={100} />
            </View>
            <SectionHead title="翻阅食材" meta="共 3 篇" />
            {ingredients.map((f, i) => (
              <Pressable
                key={f.name}
                accessibilityRole="button"
                accessibilityState={{ expanded: i === item }}
                onPress={() => setItem(i)}
                style={[s.entry, i === item && s.feature]}
              >
                <View style={s.between}>
                  <Text style={s.lineTitle}>
                    {f.name} <Text style={s.italic}>{f.en}</Text>
                  </Text>
                  <Text style={s.mini}>
                    {f.tag} {i === item ? "−" : "＋"}
                  </Text>
                </View>
                {i === item && <Text style={s.dek}>{f.text}</Text>}
              </Pressable>
            ))}
          </>
        )}
        {section === "journal" && (
          <>
            <SectionHead title="写下这一餐" meta="临时草稿" />
            <View style={s.chips}>
              {["早餐", "午餐", "晚餐", "加餐"].map((m) => (
                <Chip
                  key={m}
                  value={m}
                  on={meal === m}
                  press={() => setMeal(m)}
                />
              ))}
            </View>
            <TextInput
              accessibilityLabel="当前餐次的临时笔记"
              multiline
              maxLength={300}
              placeholder="例如：一碗燕麦，半颗梨。"
              placeholderTextColor="#75796c"
              value={note}
              onChangeText={setNote}
              style={s.input}
            />
            <View style={s.between}>
              <Text style={s.hint}>
                {note.length}/300 · 仅本次打开有效，不会上传。
              </Text>
              <Pressable accessibilityRole="button" onPress={clear}>
                <Text style={s.link}>清空草稿</Text>
              </Pressable>
            </View>
          </>
        )}
        {section === "analysis" && (
          <>
            <SectionHead title="记录概览" meta="尚无已保存记录" />
            <PeriodControl value={period} change={setPeriod} />
            <View style={s.feature}>
              <Eyebrow>OBSERVATIONS</Eyebrow>
              <Text style={s.quote}>这一{period}，留白。</Text>
              <Text style={s.dek}>
                没有记录并不代表零摄入。接入正式记录后，这里才会出现趋势。
              </Text>
            </View>
          </>
        )}
        {section === "me" && (
          <>
            <View style={s.feature}>
              <Eyebrow>YOUR FIELD JOURNAL</Eyebrow>
              <Text style={s.quote}>一本安静的食札。</Text>
              <Text style={s.dek}>当前为本地访客预览，无需注册。</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: privacy }}
              style={s.entry}
              onPress={() => setPrivacy(!privacy)}
            >
              <View style={s.between}>
                <Text style={s.lineTitle}>隐私与数据</Text>
                <Text style={s.link}>{privacy ? "收起" : "展开"}</Text>
              </View>
              {privacy && (
                <Text style={s.dek}>
                  草稿只在内存中保留；关闭或重新载入会清除。当前不会上传照片、调用
                  AI 或建立健康档案。
                </Text>
              )}
            </Pressable>
          </>
        )}
        <View style={s.foot}>
          <Text style={s.foottext}>NOURISH / 食札</Text>
          <Text style={s.foottext}>VOL. 01</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  scroll: {
    width: "100%",
    maxWidth: 1000,
    alignSelf: "center",
    paddingHorizontal: 23,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 18,
  },
  wide: { paddingHorizontal: 48, paddingTop: 26 },
  between: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  mast: { borderBottomWidth: 1, borderColor: C.stroke, paddingBottom: 12 },
  mark: {
    backgroundColor: C.green,
    width: 29,
    height: 30,
    borderTopLeftRadius: 13,
    borderBottomRightRadius: 13,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  wordmark: {
    fontFamily: serif,
    fontSize: 25,
    letterSpacing: -0.7,
    color: C.ink,
  },
  brandCN: { fontSize: 11, color: C.sage },
  preview: {
    fontSize: 11,
    color: "#586448",
    backgroundColor: "#eaecdc",
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 12,
  },
  lead: { gap: 6, paddingTop: 6 },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#5c6b53",
    letterSpacing: 1.5,
  },
  title: {
    fontFamily: serif,
    fontWeight: "600",
    fontSize: 36,
    lineHeight: 48,
    color: C.ink,
  },
  dek: { fontSize: 14, lineHeight: 23, color: "#596355" },
  hero: {
    backgroundColor: C.green,
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "center",
  },
  heroCopy: { alignItems: "flex-start", padding: 22, zIndex: 1, gap: 12 },
  heroTitle: {
    fontFamily: serif,
    color: "#fbf5de",
    fontSize: 33,
    lineHeight: 40,
  },
  heroLink: { fontSize: 12, color: "#e1e3bd", marginTop: 2 },
  art: { position: "absolute", right: 2, bottom: 9 },
  summary: { flexDirection:"row", alignItems:"center", justifyContent:"space-between", borderLeftWidth:3, borderLeftColor:"#a8b28c", paddingLeft:11, paddingVertical:4 },
  summaryTitle: { fontSize:13, fontWeight:"600", color:C.ink },
  lower: { gap: 20 },
  columns: { flexDirection: "row" },
  col: { flex: 1, gap: 9 },
  side: {
    backgroundColor: "#eeefdf",
    padding: 22,
    borderRadius: 14,
    marginLeft: 15,
  },
  sub: { fontFamily: serif, color: C.ink, fontSize: 21, fontWeight: "600" },
  mini: { fontSize: 12, color: "#646b58" },
  line: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: C.stroke,
    gap: 13,
  },
  number: { fontFamily: serif, color: "#818568", fontSize: 15 },
  lineTitle: { fontSize: 17, fontWeight: "500", color: C.ink },
  status: { fontSize: 12, color: "#666e5c", marginLeft: "auto" },
  feature: { padding: 18, backgroundColor: C.light, borderRadius: 15, gap: 10 },
  entry: { padding: 16, borderBottomWidth: 1, borderColor: C.stroke, gap: 8 },
  italic: {
    fontFamily: serif,
    fontStyle: "italic",
    fontSize: 14,
    color: C.sage,
  },
  chips: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  chip: {
    minHeight: 44,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#b7c0a7",
    paddingHorizontal: 14,
    borderRadius: 23,
  },
  chipOn: { backgroundColor: C.green, borderColor: C.green },
  quote: { fontFamily: serif, color: C.ink, fontSize: 25, lineHeight: 35 },
  input: {
    minHeight: 140,
    textAlignVertical: "top",
    backgroundColor: "#fffdf5",
    borderWidth: 1,
    borderColor: C.stroke,
    borderRadius: 15,
    padding: 14,
    fontSize: 16,
    color: C.ink,
  },
  link: { fontSize: 13, color: "#305635", paddingVertical: 10 },
  hint: { flex: 1, fontSize: 11, lineHeight: 18, color: C.sage },
  foot: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 7,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: C.stroke,
  },
  foottext: { fontSize: 9, letterSpacing: 1.5, color: "#67705a" },
});
