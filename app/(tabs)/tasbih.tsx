import { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useUserStore } from '../../stores/userStore';
import { useTasbihStore } from '../../stores/tasbihStore';
import { Colors, Shadows } from '../../constants/colors';

const DHIKRS = [
  { id:'subhan', ar:'سُبْحَانَ اللَّهِ', tl:'Subhan Allah', tr:'Gloire à Allah' },
  { id:'alhamd', ar:'الْحَمْدُ لِلَّهِ', tl:'Alhamdulillah', tr:'Louange à Allah' },
  { id:'allahu', ar:'اللَّهُ أَكْبَرُ', tl:'Allahu Akbar', tr:'Allah est le Plus Grand' },
  { id:'astagh', ar:'أَسْتَغْفِرُ اللَّهَ', tl:'Astaghfirullah', tr:'Je demande pardon à Allah' },
];
const TARGETS = [33, 34, 99, 100];

export default function TasbihScreen() {
  const { user } = useUserStore();
  const { count, target, dhikrType, tap, reset, setTarget, setDhikr } = useTasbihStore();
  const uid = user?.uid || '';
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [celebrating, setCelebrating] = useState(false);
  const prevCycle = useRef(0);
  const dhikr = DHIKRS.find(d => d.id === dhikrType) || DHIKRS[0];
  const progress = (count % target) / target;
  const cycles = Math.floor(count / target);

  const handleTap = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.88, duration: 70, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 10 }),
    ]).start();
    await tap(uid);
    const newCycles = Math.floor((count + 1) / target);
    if (newCycles > prevCycle.current) {
      prevCycle.current = newCycles;
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setCelebrating(true);
      setTimeout(() => setCelebrating(false), 2000);
    }
  };

  const handleReset = () => {
    Alert.alert('Réinitialiser', 'Remettre le compteur à zéro ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Réinitialiser', style: 'destructive', onPress: () => { reset(uid); prevCycle.current = 0; } },
    ]);
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[Colors.deep, Colors.forest]} style={s.header}>
          <Text style={s.title}>Tasbih 📿</Text>
          <Text style={s.sub}>L'élément signature</Text>
        </LinearGradient>

        {celebrating && (
          <View style={s.banner}>
            <LinearGradient colors={[Colors.goldDark, Colors.gold]} style={s.bannerGrad}>
              <Text style={s.bannerText}>🌟 Cycle accompli ! Masha Allah</Text>
            </LinearGradient>
          </View>
        )}

        <View style={s.center}>
          {/* Progress ring */}
          <View style={s.ringOuter}>
            <View style={[s.ringFill, { height: `${progress * 100}%` as any }]}/>
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity onPress={handleTap} activeOpacity={1}>
                <LinearGradient
                  colors={celebrating ? [Colors.goldDark, Colors.gold] : [Colors.mid, Colors.forest, Colors.deep]}
                  style={s.btn}
                >
                  <Text style={s.countNum}>{count}</Text>
                  <Text style={s.countSub}>{dhikr.tl}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          </View>

          <Text style={s.arabic}>{dhikr.ar}</Text>
          <Text style={s.trad}>{dhikr.tr}</Text>

          <View style={s.statsRow}>
            {[{v:cycles,l:'Cycles'},{v:count%target,l:'En cours'},{v:Math.max(0,target-(count%target)),l:'Restants'}].map((st,i)=>(
              <View key={st.l} style={[s.statItem, i<2&&s.statBorder]}>
                <Text style={s.statV}>{st.v}</Text>
                <Text style={s.statL}>{st.l}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity onPress={handleReset} style={s.resetBtn}>
            <Text style={s.resetText}>↺ Réinitialiser</Text>
          </TouchableOpacity>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Objectif du cycle</Text>
          <View style={s.targetRow}>
            {TARGETS.map(t => (
              <TouchableOpacity key={t} style={[s.targetBtn, target===t&&s.targetActive]} onPress={()=>setTarget(t)}>
                <Text style={[s.targetText, target===t&&s.targetTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Type de dhikr</Text>
          {DHIKRS.map(d => (
            <TouchableOpacity key={d.id} style={[s.dhikrRow, dhikrType===d.id&&s.dhikrActive]} onPress={()=>setDhikr(d.id)}>
              <View style={[s.dot, dhikrType===d.id&&s.dotActive]}/>
              <View style={{flex:1}}>
                <Text style={[s.dhikrTitle, dhikrType===d.id&&{color:Colors.forest}]}>{d.tl}</Text>
                <Text style={s.dhikrSub}>{d.tr}</Text>
              </View>
              <Text style={s.dhikrAr}>{d.ar}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{height:20}}/>
      </ScrollView>
    </SafeAreaView>
  );
}

const BTN = 170;
const s = StyleSheet.create({
  container:{flex:1,backgroundColor:Colors.cream},
  header:{paddingHorizontal:20,paddingTop:16,paddingBottom:20},
  title:{fontSize:26,fontWeight:'800',color:Colors.white},sub:{fontSize:11,color:'rgba(255,255,255,0.45)',marginTop:2},
  banner:{marginHorizontal:16,marginTop:12,borderRadius:16,overflow:'hidden'},
  bannerGrad:{padding:13,alignItems:'center'},bannerText:{fontSize:15,fontWeight:'800',color:Colors.white},
  center:{alignItems:'center',paddingVertical:24,paddingHorizontal:20},
  ringOuter:{width:BTN+40,height:BTN+40,borderRadius:(BTN+40)/2,backgroundColor:Colors.faint,alignItems:'center',justifyContent:'center',marginBottom:18,overflow:'hidden',position:'relative',...Shadows.md},
  ringFill:{position:'absolute',bottom:0,left:0,right:0,backgroundColor:Colors.pale+'80'},
  btn:{width:BTN,height:BTN,borderRadius:BTN/2,alignItems:'center',justifyContent:'center',...Shadows.md},
  countNum:{fontSize:56,fontWeight:'900',color:Colors.white,lineHeight:60},
  countSub:{fontSize:11,color:'rgba(255,255,255,0.65)',fontWeight:'600'},
  arabic:{fontSize:24,textAlign:'center',color:Colors.ink,marginBottom:4,fontWeight:'500'},
  trad:{fontSize:13,color:Colors.muted,marginBottom:18},
  statsRow:{flexDirection:'row',backgroundColor:Colors.white,borderRadius:18,width:'100%',marginBottom:14,...Shadows.sm,borderWidth:1,borderColor:Colors.faint},
  statItem:{flex:1,paddingVertical:14,alignItems:'center'},statBorder:{borderRightWidth:1,borderRightColor:Colors.faint},
  statV:{fontSize:22,fontWeight:'900',color:Colors.ink},statL:{fontSize:9,color:Colors.muted,fontWeight:'700',textTransform:'uppercase'},
  resetBtn:{backgroundColor:Colors.paper,borderRadius:20,paddingHorizontal:18,paddingVertical:9,borderWidth:1,borderColor:Colors.faint},
  resetText:{fontSize:12,color:Colors.muted,fontWeight:'700'},
  section:{paddingHorizontal:18,marginBottom:22},sectionTitle:{fontSize:15,fontWeight:'800',color:Colors.ink,marginBottom:12},
  targetRow:{flexDirection:'row',gap:10},
  targetBtn:{flex:1,paddingVertical:12,borderRadius:13,alignItems:'center',backgroundColor:Colors.white,borderWidth:1.5,borderColor:Colors.faint},
  targetActive:{backgroundColor:Colors.forest,borderColor:Colors.forest},
  targetText:{fontSize:16,fontWeight:'800',color:Colors.muted},targetTextActive:{color:Colors.white},
  dhikrRow:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:Colors.white,borderRadius:14,padding:13,marginBottom:8,borderWidth:1.5,borderColor:Colors.faint},
  dhikrActive:{backgroundColor:Colors.forest+'0E',borderColor:Colors.forest},
  dot:{width:8,height:8,borderRadius:4,backgroundColor:Colors.faint},dotActive:{backgroundColor:Colors.primary},
  dhikrTitle:{fontSize:13,fontWeight:'700',color:Colors.ink},dhikrSub:{fontSize:10,color:Colors.muted,marginTop:1},dhikrAr:{fontSize:15,color:Colors.muted},
});
