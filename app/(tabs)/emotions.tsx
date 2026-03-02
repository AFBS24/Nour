import { useState, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { Colors, Shadows } from '../../constants/colors';

const EMOTIONS = [
  { id:'stress',    label:'Stress',     emoji:'😰', color:'#C8872A', bg:'#FEF3C7' },
  { id:'tristesse', label:'Tristesse',  emoji:'😢', color:'#1D4ED8', bg:'#DBEAFE' },
  { id:'colere',    label:'Colère',     emoji:'😤', color:'#B91C1C', bg:'#FEE2E2' },
  { id:'peur',      label:'Peur',       emoji:'😨', color:'#6D28D9', bg:'#EDE9FE' },
  { id:'motivation',label:'Motivation', emoji:'💪', color:'#065F46', bg:'#D1FAE5' },
  { id:'gratitude', label:'Gratitude',  emoji:'🙏', color:'#92400E', bg:'#FEF3C7' },
];

const CONTENT: Record<string, any> = {
  stress:    { ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', fr:'"C\'est par le rappel d\'Allah que les cœurs trouvent la paix."', ref:'Coran 13:28', conseil:'Fais des ablutions, prie 2 rakats et confie-toi à Allah.' },
  tristesse: { ar:'إِنَّ مَعَ الْعُسْرِ يُسْرًا', fr:'"Certes, avec la difficulté vient la facilité."', ref:'Coran 94:6', conseil:'Allah n\'abandonne jamais ceux qui L\'invoquent avec sincérité.' },
  colere:    { ar:'وَالْكَاظِمِينَ الْغَيْظَ', fr:'"Et ceux qui ravale leur colère..."', ref:'Coran 3:134', conseil:'Dis Aoudhou billahi mina shaytan et assieds-toi si tu es debout.' },
  peur:      { ar:'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', fr:'"Allah nous suffit, Il est l\'Excellent Protecteur."', ref:'Coran 3:173', conseil:'Répète "Hasbunallah wa ni\'mal wakil" 7 fois.' },
  motivation:{ ar:'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ', fr:'"L\'être humain n\'obtient que le fruit de ses efforts."', ref:'Coran 53:39', conseil:'Commence par Bismillah et aie confiance en ton potentiel.' },
  gratitude: { ar:'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ', fr:'"Si vous êtes reconnaissants, J\'augmenterai vos bienfaits."', ref:'Coran 14:7', conseil:'Dis Alhamdulillah 33 fois et note 3 bienfaits aujourd\'hui.' },
};

export default function EmotionsScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string|null>(null);
  const slideAnim = useRef(new Animated.Value(40)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const content = selected ? CONTENT[selected] : null;
  const emotion = selected ? EMOTIONS.find(e=>e.id===selected) : null;

  const handleSelect = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (id === selected) { setSelected(null); return; }
    setSelected(id);
    slideAnim.setValue(40); fadeAnim.setValue(0);
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(slideAnim, { toValue:0, useNativeDriver:true, damping:18, stiffness:150 }),
        Animated.timing(fadeAnim, { toValue:1, duration:350, useNativeDriver:true }),
      ]).start();
    }, 60);
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[Colors.deep, Colors.primary]} style={s.header}>
          <Text style={s.headerEye}>MODULE</Text>
          <Text style={s.headerTitle}>Comment vas-tu ? 💚</Text>
          <Text style={s.headerSub}>Choisis ton état du moment</Text>
        </LinearGradient>
        <View style={s.content}>
          <View style={s.grid}>
            {EMOTIONS.map(em => {
              const active = selected===em.id;
              return (
                <TouchableOpacity key={em.id} style={[s.card, {borderColor:active?em.color+'80':Colors.faint}]} onPress={()=>handleSelect(em.id)} activeOpacity={0.8}>
                  <View style={[s.cardInner, {backgroundColor:active?em.bg:Colors.white}]}>
                    <Text style={s.cardEmoji}>{em.emoji}</Text>
                    <Text style={[s.cardLabel,{color:active?em.color:Colors.charcoal}]}>{em.label}</Text>
                    {active && <View style={[s.checkBadge,{backgroundColor:em.color}]}><Text style={{color:'#fff',fontSize:9,fontWeight:'900'}}>✓</Text></View>}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {content && emotion && (
            <Animated.View style={{opacity:fadeAnim, transform:[{translateY:slideAnim}]}}>
              <View style={[s.emotionHeader,{backgroundColor:emotion.bg}]}>
                <Text style={{fontSize:28}}>{emotion.emoji}</Text>
                <View>
                  <Text style={[s.emotionTitle,{color:emotion.color}]}>Pour ta {emotion.label.toLowerCase()}</Text>
                  <Text style={[s.emotionSub,{color:emotion.color+'99'}]}>Ce qu'Allah nous enseigne</Text>
                </View>
              </View>

              <View style={s.versetCard}>
                <Text style={s.cardTagLabel}>📖 VERSET DU CORAN</Text>
                <Text style={s.arabic}>{content.ar}</Text>
                <Text style={s.translation}>{content.fr}</Text>
                <Text style={s.ref}>{content.ref}</Text>
              </View>

              <View style={s.conseilCard}>
                <Text style={s.cardTagLabel}>💡 CONSEIL SPIRITUEL</Text>
                <Text style={s.conseilText}>{content.conseil}</Text>
              </View>

              <TouchableOpacity onPress={()=>router.push('/(tabs)/tasbih')} activeOpacity={0.85}>
                <LinearGradient colors={[Colors.primary, Colors.mid]} style={s.cta} start={{x:0,y:0}} end={{x:1,y:0}}>
                  <View>
                    <Text style={s.ctaTitle}>Je veux pratiquer maintenant</Text>
                    <Text style={s.ctaSub}>Commencer le dhikr →</Text>
                  </View>
                  <View style={s.ctaArrow}><Ionicons name="arrow-forward" size={18} color={Colors.white}/></View>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          )}

          {!selected && (
            <View style={s.placeholder}>
              <Text style={{fontSize:48,marginBottom:14}}>🌿</Text>
              <Text style={s.placeholderTitle}>Sélectionne ton état</Text>
              <Text style={s.placeholderSub}>Un contenu personnalisé t'attend</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:Colors.cream},
  header:{paddingHorizontal:20,paddingTop:18,paddingBottom:28,borderBottomLeftRadius:24,borderBottomRightRadius:24},
  headerEye:{fontSize:10,color:'rgba(255,255,255,0.5)',fontWeight:'800',letterSpacing:1,marginBottom:4},
  headerTitle:{fontSize:24,fontWeight:'800',color:Colors.white,marginBottom:6},
  headerSub:{fontSize:13,color:'rgba(255,255,255,0.55)',lineHeight:19},
  content:{padding:14},
  grid:{flexDirection:'row',flexWrap:'wrap',gap:10,marginBottom:18},
  card:{width:'47%',borderRadius:18,overflow:'hidden',borderWidth:1.5,...Shadows.sm},
  cardInner:{padding:16,alignItems:'center',position:'relative',minHeight:90,justifyContent:'center'},
  cardEmoji:{fontSize:30,marginBottom:6},cardLabel:{fontSize:13,fontWeight:'700'},
  checkBadge:{position:'absolute',top:8,right:8,width:18,height:18,borderRadius:9,alignItems:'center',justifyContent:'center'},
  emotionHeader:{flexDirection:'row',alignItems:'center',gap:12,borderRadius:16,padding:14,marginBottom:12},
  emotionTitle:{fontSize:15,fontWeight:'800'},emotionSub:{fontSize:11,marginTop:2},
  versetCard:{backgroundColor:Colors.white,borderRadius:18,padding:16,marginBottom:10,...Shadows.sm,borderWidth:1,borderColor:Colors.faint},
  cardTagLabel:{fontSize:10,fontWeight:'800',color:Colors.muted,letterSpacing:0.8,marginBottom:12},
  arabic:{fontSize:20,textAlign:'right',color:Colors.ink,lineHeight:34,marginBottom:10,fontWeight:'500'},
  translation:{fontSize:13,color:Colors.charcoal,lineHeight:21,fontStyle:'italic',marginBottom:8},
  ref:{fontSize:11,color:Colors.gold,fontWeight:'700'},
  conseilCard:{backgroundColor:Colors.paper,borderRadius:18,padding:16,marginBottom:12,borderWidth:1,borderColor:Colors.faint},
  conseilText:{fontSize:13,color:Colors.charcoal,lineHeight:21,marginTop:8},
  cta:{borderRadius:18,padding:16,flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:10,...Shadows.md},
  ctaTitle:{fontSize:14,fontWeight:'800',color:Colors.white},ctaSub:{fontSize:11,color:'rgba(255,255,255,0.65)',marginTop:2},
  ctaArrow:{width:38,height:38,borderRadius:19,backgroundColor:'rgba(255,255,255,0.15)',alignItems:'center',justifyContent:'center'},
  placeholder:{alignItems:'center',paddingVertical:40},placeholderTitle:{fontSize:15,fontWeight:'700',color:Colors.charcoal,marginBottom:6},placeholderSub:{fontSize:13,color:Colors.muted},
});
