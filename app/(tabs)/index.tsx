import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useUserStore } from '../../stores/userStore';
import { useObjectivesStore } from '../../stores/objectivesStore';
import { useTasbihStore } from '../../stores/tasbihStore';
import { Colors, Shadows } from '../../constants/colors';

const QUOTES = [
  { ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', fr:'"C\'est par le rappel d\'Allah que les cœurs trouvent la paix."', ref:'Coran 13:28' },
  { ar:'إِنَّ مَعَ الْعُسْرِ يُسْرًا', fr:'"Certes, avec la difficulté vient la facilité."', ref:'Coran 94:6' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useUserStore();
  const { objectives, completionRate, load } = useObjectivesStore();
  const { count, streak, load: loadT } = useTasbihStore();
  const [refreshing, setRefreshing] = useState(false);
  const uid = user?.uid || '';
  const quote = QUOTES[new Date().getDay() % QUOTES.length];
  const done = objectives.filter(o => o.isDone).length;

  useEffect(() => { load(uid); loadT(uid); }, [uid]);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([load(uid), loadT(uid)]);
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.gold}/>}>
        <LinearGradient colors={[Colors.deep, Colors.forest, Colors.primary]} style={s.header}>
          <View style={s.decoCircle}/>
          <Text style={s.date}>{format(new Date(),'EEEE d MMMM',{locale:fr})}</Text>
          <Text style={s.greeting}>Assalamu alaykum 🌙</Text>
          <Text style={s.name}>{user?.displayName || 'Cher(e) frère/sœur'}</Text>
          <View style={s.statsRow}>
            {[{v:count,l:'dhikr',e:'📿'},{v:streak,l:'streak',e:'🔥'},{v:done+'/'+objectives.length,l:'objectifs',e:'✅'}].map(st=>(
              <View key={st.l} style={s.stat}>
                <Text style={s.statE}>{st.e}</Text>
                <Text style={s.statV}>{st.v}</Text>
                <Text style={s.statL}>{st.l}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        <View style={s.content}>
          <View style={s.quoteCard}>
            <View style={s.goldBar}/>
            <View style={{flex:1, paddingLeft:12}}>
              <Text style={s.quoteLabel}>🍃 PAROLE DU JOUR</Text>
              <Text style={s.arabic}>{quote.ar}</Text>
              <Text style={s.quoteFr}>{quote.fr}</Text>
              <Text style={s.quoteRef}>{quote.ref}</Text>
            </View>
          </View>

          <View style={s.grid}>
            <TouchableOpacity style={s.cardGreen} onPress={()=>router.push('/(tabs)/emotions')}>
              <LinearGradient colors={[Colors.primary, Colors.mid]} style={s.cardGrad}>
                <Text style={s.cardEmoji}>💚</Text>
                <Text style={s.cardLabel}>Émotions</Text>
                <Text style={s.cardSub}>Comment vas-tu ?</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={s.cardGold} onPress={()=>router.push('/(tabs)/tasbih')}>
              <LinearGradient colors={[Colors.goldDark, Colors.gold]} style={s.cardGrad}>
                <Text style={s.cardEmoji}>📿</Text>
                <Text style={s.cardLabel}>Tasbih</Text>
                <Text style={s.cardSub}>{count} dhikr aujourd'hui</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Objectifs du jour</Text>
            <TouchableOpacity onPress={()=>router.push('/(tabs)/objectives')}>
              <Text style={s.seeAll}>Voir tout →</Text>
            </TouchableOpacity>
          </View>

          <View style={s.objCard}>
            {objectives.slice(0,4).map((obj,i)=>(
              <View key={obj.id} style={[s.objRow, i<Math.min(objectives.length,4)-1&&s.objBorder]}>
                <View style={[s.check, obj.isDone&&s.checkDone]}>
                  {obj.isDone && <Text style={{color:'#fff',fontSize:10,fontWeight:'900'}}>✓</Text>}
                </View>
                <Text style={[s.objText, obj.isDone&&s.objDone]}>{obj.title}</Text>
                {obj.isDone && <View style={s.donePill}><Text style={s.donePillText}>Fait</Text></View>}
              </View>
            ))}
            {objectives.length === 0 && <Text style={s.emptyObj}>Aucun objectif pour aujourd'hui</Text>}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:Colors.cream},
  header:{paddingHorizontal:20,paddingTop:16,paddingBottom:28,borderBottomLeftRadius:28,borderBottomRightRadius:28,overflow:'hidden',position:'relative'},
  decoCircle:{position:'absolute',top:-40,right:-40,width:160,height:160,borderRadius:80,borderWidth:30,borderColor:'rgba(201,168,76,0.07)'},
  date:{fontSize:11,color:'rgba(255,255,255,0.5)',fontWeight:'600',textTransform:'capitalize',marginBottom:2},
  greeting:{fontSize:15,color:'rgba(255,255,255,0.7)',fontWeight:'500'},
  name:{fontSize:22,fontWeight:'800',color:Colors.goldLight,marginBottom:16},
  statsRow:{flexDirection:'row',gap:8},
  stat:{backgroundColor:'rgba(255,255,255,0.12)',borderRadius:12,paddingHorizontal:12,paddingVertical:8,alignItems:'center',flex:1},
  statE:{fontSize:14,marginBottom:2},statV:{fontSize:16,fontWeight:'900',color:Colors.white},statL:{fontSize:9,color:'rgba(255,255,255,0.5)'},
  content:{padding:14},
  quoteCard:{backgroundColor:Colors.white,borderRadius:18,padding:16,marginBottom:14,flexDirection:'row',...Shadows.sm,borderWidth:1,borderColor:Colors.faint},
  goldBar:{width:4,backgroundColor:Colors.gold,borderRadius:2},
  quoteLabel:{fontSize:9,fontWeight:'800',color:Colors.gold,letterSpacing:1,marginBottom:6},
  arabic:{fontSize:18,textAlign:'right',color:Colors.ink,lineHeight:30,marginBottom:8},
  quoteFr:{fontSize:12,color:Colors.charcoal,fontStyle:'italic',lineHeight:19,marginBottom:4},
  quoteRef:{fontSize:10,color:Colors.gold,fontWeight:'700'},
  grid:{flexDirection:'row',gap:10,marginBottom:20},
  cardGreen:{flex:1,borderRadius:18,overflow:'hidden',...Shadows.md},cardGold:{flex:1,borderRadius:18,overflow:'hidden',...Shadows.md},
  cardGrad:{padding:16},cardEmoji:{fontSize:26,marginBottom:8},
  cardLabel:{fontSize:15,fontWeight:'800',color:Colors.white,marginBottom:2},cardSub:{fontSize:10,color:'rgba(255,255,255,0.65)'},
  sectionHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:12},
  sectionTitle:{fontSize:16,fontWeight:'800',color:Colors.ink},seeAll:{fontSize:12,color:Colors.gold,fontWeight:'700'},
  objCard:{backgroundColor:Colors.white,borderRadius:18,overflow:'hidden',...Shadows.sm,borderWidth:1,borderColor:Colors.faint},
  objRow:{flexDirection:'row',alignItems:'center',gap:12,paddingHorizontal:16,paddingVertical:13},
  objBorder:{borderBottomWidth:1,borderBottomColor:Colors.faint},
  check:{width:22,height:22,borderRadius:7,borderWidth:2,borderColor:Colors.faint,alignItems:'center',justifyContent:'center'},
  checkDone:{backgroundColor:Colors.primary,borderColor:Colors.primary},
  objText:{fontSize:13,fontWeight:'600',color:Colors.ink,flex:1},
  objDone:{textDecorationLine:'line-through',color:Colors.muted},
  donePill:{backgroundColor:'#E8F5EC',borderRadius:20,paddingHorizontal:8,paddingVertical:3},
  donePillText:{fontSize:10,fontWeight:'800',color:Colors.primary},
  emptyObj:{padding:16,textAlign:'center',color:Colors.muted,fontSize:13},
});
