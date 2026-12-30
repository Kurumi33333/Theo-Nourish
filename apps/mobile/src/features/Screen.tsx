import {useState} from "react";
import {router} from "expo-router";
import {Pressable,ScrollView,StyleSheet,Text,TextInput,View,useWindowDimensions} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {Artwork} from "../components/Artwork";
import {Icon} from "../components/Icon";
import {PeriodControl} from "../components/PeriodControl";
import {useDraft} from "./draft";
import type {Section} from "./sections";

const C={paper:"#fcfdfb",ink:"#181e19",sub:"#626c64",green:"#104b2b",pale:"#eaf1e8",soft:"#f2f5f0"};
const titles={today:"今天",discover:"发现食材",journal:"记录一餐",analysis:"饮食趋势",me:"我的"} as const;
const foods=[["西洋梨","清甜，爽脆的果实。"],["燕麦","适合制作粥和谷物餐。"],["菠菜","鲜嫩的深绿色叶菜。"]];
function Button({label,onPress}:{label:string;onPress:()=>void}){
 return <Pressable accessibilityRole="button" onPress={onPress} style={({pressed})=>[s.button,pressed&&{opacity:.8}]}><Text style={s.buttonText}>{label}</Text><Icon name="arrow" color="white" size={20}/></Pressable>;
}
export function Screen({section}:{section:Section}){
 const wide=useWindowDimensions().width>=760;
 const [period,setPeriod]=useState("周"),[item,setItem]=useState(0),[privacy,setPrivacy]=useState(false);
 const {meal,note,setMeal,setNote,clear}=useDraft();
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
 const date=new Intl.DateTimeFormat("zh-CN",{month:"long",day:"numeric",weekday:"long",timeZone:zone}).format(new Date());
 return <SafeAreaView edges={["top","left","right"]} style={s.safe}>
 <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.body,wide&&s.wide]}>
 <View style={s.row}><View style={s.brand}><Icon name="sprig" color={C.green} size={21}/><Text style={s.brandText}>禾记</Text></View><Text style={s.small}>预览版</Text></View>
 <Text accessibilityRole="header" style={s.title}>{titles[section]}</Text>
 {section==="today"&&<>
 <Text style={s.subtle}>{date}</Text>
 <View style={s.focus}><Text style={s.subtle}>今日营养目标</Text><Text style={s.value}>—</Text><Text style={s.subtle}>尚未设置目标</Text><View style={s.track}/></View>
 <View style={s.row}><Text style={s.heading}>我的餐次</Text><Text style={s.small}>未保存记录</Text></View>
 {["早餐","午餐","晚餐"].map((m,i)=><Pressable accessibilityRole="button" key={m} onPress={()=>{setMeal(m);router.navigate("/journal")}} style={s.meal}><View style={s.mealIcon}><Icon name="today" size={20}/></View><View style={s.flex}><Text style={s.label}>{m}</Text><Text style={s.small}>{meal===m&&note?"本次草稿":"未记录"}</Text></View><Icon name="arrow" size={18}/></Pressable>)}
 <Button label="记录一餐" onPress={()=>router.navigate("/journal")}/>
 </>}
 {section==="discover"&&<>
 <View style={s.picture}><Artwork size={232}/></View>
 <Text style={s.heading}>{foods[item][0]}</Text><Text style={s.subtle}>{foods[item][1]}</Text>
 <View style={s.chips}>{foods.map((f,i)=><Pressable key={f[0]} accessibilityRole="button" accessibilityState={{selected:i===item}} onPress={()=>setItem(i)} style={[s.chip,i===item&&s.selected]}><Text style={i===item?s.white:s.label}>{f[0]}</Text></Pressable>)}</View>
 <Text style={s.small}>食材笔记 · 非个性化推荐</Text>
 </>}
 {section==="journal"&&<>
 <Text style={s.subtle}>选择餐次</Text><View style={s.chips}>{["早餐","午餐","晚餐","加餐"].map(m=><Pressable key={m} accessibilityRole="button" accessibilityState={{selected:meal===m}} onPress={()=>setMeal(m)} style={[s.chip,meal===m&&s.selected]}><Text style={meal===m?s.white:s.label}>{m}</Text></Pressable>)}</View>
 <TextInput accessibilityLabel="当前餐次的临时笔记" multiline maxLength={300} placeholder="这一餐吃了什么？" placeholderTextColor="#737d73" value={note} onChangeText={setNote} style={s.input}/>
 <View style={s.row}><Text style={s.small}>临时草稿 · {note.length}/300</Text><Pressable accessibilityRole="button" onPress={clear} style={s.touch}><Text style={s.link}>清空草稿</Text></Pressable></View>
 <Text style={s.small}>草稿只在本次打开时保留，不会上传或保存。</Text>
 <Button label="返回今日" onPress={()=>router.navigate("/")}/>
 </>}
 {section==="analysis"&&<>
 <PeriodControl value={period} change={setPeriod}/>
 <View style={s.focus}><Text style={s.subtle}>这一{period}</Text><Text style={s.value}>—</Text><Text style={s.label}>尚无已保存记录</Text></View>
 <Text style={s.subtle}>没有记录不代表零摄入。</Text>
 <Button label="记录一餐" onPress={()=>router.navigate("/journal")}/>
 </>}
 {section==="me"&&<>
 <View style={s.profile}><View style={s.avatar}><Icon name="me" size={34}/></View><Text style={s.heading}>访客</Text><Text style={s.small}>本地预览 · 未登录</Text></View>
 <Pressable accessibilityRole="button" accessibilityState={{expanded:privacy}} style={[s.row,s.touch]} onPress={()=>setPrivacy(!privacy)}><Text style={s.label}>隐私与数据</Text><Text style={s.link}>{privacy?"收起":"展开"}</Text></Pressable>
 {privacy&&<Text style={s.subtle}>草稿只在内存中保留。关闭或重新载入会清除。不会上传照片、调用 AI 或建立健康档案。</Text>}
 </>}
 </ScrollView>
 </SafeAreaView>;
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.paper},body:{width:"100%",alignSelf:"center",maxWidth:600,paddingHorizontal:26,paddingTop:14,paddingBottom:26,gap:18},wide:{paddingTop:38,maxWidth:690,paddingHorizontal:48},
 row:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",gap:8},brand:{flexDirection:"row",alignItems:"center",gap:6},brandText:{fontSize:16,fontWeight:"700",color:C.green},title:{fontSize:37,fontWeight:"800",letterSpacing:-1.2,color:C.ink,marginTop:6},heading:{fontSize:23,fontWeight:"700",color:C.ink},subtle:{fontSize:14,lineHeight:21,color:C.sub},small:{fontSize:12,color:C.sub,lineHeight:18},label:{fontSize:16,fontWeight:"600",color:C.ink},focus:{backgroundColor:C.pale,borderRadius:34,padding:26,gap:7,minHeight:174,justifyContent:"center"},value:{fontSize:56,fontWeight:"800",color:C.ink,lineHeight:69},track:{height:7,borderRadius:10,backgroundColor:"#d6e0d6",marginTop:8},
 meal:{flexDirection:"row",alignItems:"center",gap:13,minHeight:51},flex:{flex:1,gap:4},mealIcon:{width:46,height:46,borderRadius:23,backgroundColor:C.pale,justifyContent:"center",alignItems:"center"},button:{minHeight:58,backgroundColor:C.green,borderRadius:32,flexDirection:"row",alignItems:"center",justifyContent:"center",gap:12,marginTop:7},buttonText:{fontSize:17,fontWeight:"700",color:"white"},picture:{alignItems:"center",justifyContent:"center",minHeight:246,backgroundColor:C.soft,borderRadius:38},
 chips:{flexDirection:"row",gap:8,flexWrap:"wrap"},chip:{paddingHorizontal:17,minHeight:46,justifyContent:"center",borderRadius:25,backgroundColor:C.soft},selected:{backgroundColor:C.green},white:{color:"white",fontWeight:"600",fontSize:16},input:{minHeight:176,padding:20,backgroundColor:C.soft,borderRadius:24,fontSize:16,textAlignVertical:"top",color:C.ink},touch:{minHeight:44,justifyContent:"center"},link:{fontSize:14,color:C.green,fontWeight:"600"},profile:{alignItems:"center",gap:9,paddingVertical:22},avatar:{width:80,height:80,borderRadius:40,backgroundColor:C.pale,alignItems:"center",justifyContent:"center"},
});
