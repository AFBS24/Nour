import { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Shadows } from '../../constants/colors';

const ARTICLES = [
  { id:'1', emoji:'⚔️', category:'discipline', title:'La discipline, clé du paradis', excerpt:'La régularité dans les actes d\'adoration est plus chère à Allah que leur quantité.', time:4, content:'La discipline spirituelle ne signifie pas se contraindre, mais s\'aligner avec ce que ton âme désire vraiment...' },
  { id:'2', emoji:'💚', category:'emotions', title:'Gérer ses émotions avec l\'Islam', excerpt:'L\'Islam nous enseigne que les émotions sont un don d\'Allah, pas une faiblesse.', time:5, content:'Les émotions sont une partie intégrante de notre humanité...' },
  { id:'3', emoji:'⏰', category:'organisation', title:'Organiser sa journée avec Barakah', excerpt:'Commencer par Fajr structure toute la journée et attire la bénédiction divine.', time:3, content:'La Barakah est cette bénédiction divine qui multiplie les fruits de nos actions...' },
  { id:'4', emoji:'🌿', category:'patience', title:'La patience : un trésor caché', excerpt:'Allah est avec les patients. La sabr est une des vertus les plus élevées en Islam.', time:6, content:'La patience en Islam, la sabr, est bien plus qu\'endurer passivement...' },
  { id:'5', emoji:'🌟', category:'motivation', title:'Se motiver pour Allah, pas pour les hommes', excerpt:'Quand ton intention est purifiée, chaque action devient un acte d\'adoration.', time:4, content:'La sincérité de l\'intention, l\'ikhlas, est le secret de la vraie motivation...' },
];

const FILTERS = [
  { id:'all',l:'Tout',e:'🌿' }, { id:'discipline',l:'Discipline',e:'⚔️' },
  { id:'emotions',l:'Émotions',e:'💚' }, { id:'organisation',l:'Organisation',e:'⏰' },
  { id:'patience',l:'Patience',e:'🌿' }, { id:'motivation',l:'Motivation',e:'🌟' },
];

export default function ElevationScreen() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState<string|null>(null);
  const [saved, setSaved] = useState<Record<string,boolean>>({'2':true});
  const articles = filter==='all' ? ARTICLES : ARTICLES.filter(a=>a.category===filter);

  return (
    <SafeAreaView style={s.container}>
      <LinearGradient colors={['#2D1B47','#6D28D9']} style={s.header}>
        <Text style={s.title}>Élévation ✨</Text>
        <Text style={s.sub}>Grandir en foi et en sagesse</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filtersRow}>
          {FILTERS.map(f=>(
            <TouchableOpacity key={f.id} style={[s.chip, filter===f.id&&s.chipActive]} onPress={()=>setFilter(f.id)}>
              <Text style={s.chipE}>{f.e}</Text>
              <Text style={[s.chipL, filter===f.id&&s.chipLActive]}>{f.l}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{padding:14}}>
          {articles.map(a=>(
            <TouchableOpacity key={a.id} style={s.card} onPress={()=>setExpanded(expanded===a.id?null:a.id)} activeOpacity={0.85}>
              <View style={s.cardTop}>
                <View style={s.cardEmoji}><Text style={{fontSize:24}}>{a.emoji}</Text></View>
                <View style={{flex:1}}>
                  <Text style={s.cardTitle}>{a.title}</Text>
                </View>
                <TouchableOpacity onPress={()=>setSaved(sv=>({...sv,[a.id]:!sv[a.id]}))}>
                  <Ionicons name={saved[a.id]?'bookmark':'bookmark-outline'} size={18} color={saved[a.id]?Colors.gold:Colors.muted}/>
                </TouchableOpacity>
              </View>
              <Text style={s.cardExcerpt} numberOfLines={expanded===a.id?undefined:2}>{a.excerpt}</Text>
              {expanded===a.id && <Text style={s.cardContent}>{a.content}</Text>}
              <View style={s.cardFooter}>
                <Ionicons name="time-outline" size={12} color={Colors.muted}/>
                <Text style={s.cardTime}>{a.time} min</Text>
                <Text style={s.cardCta}>{expanded===a.id?'Réduire ↑':'Lire →'}</Text>
              </View>
            </TouchableOpacity>
          ))}
          <View style={{height:20}}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:Colors.cream},
  header:{paddingHorizontal:18,paddingTop:16,paddingBottom:18},
  title:{fontSize:24,fontWeight:'800',color:Colors.white},sub:{fontSize:12,color:'rgba(255,255,255,0.55)',marginTop:3,marginBottom:2},
  filtersRow:{gap:8,paddingVertical:12,paddingRight:4},
  chip:{flexDirection:'row',alignItems:'center',gap:5,paddingHorizontal:13,paddingVertical:7,borderRadius:20,backgroundColor:'rgba(255,255,255,0.12)'},
  chipActive:{backgroundColor:Colors.goldLight},chipE:{fontSize:12},
  chipL:{fontSize:11,fontWeight:'700',color:'rgba(255,255,255,0.65)'},chipLActive:{color:Colors.goldDark},
  card:{backgroundColor:Colors.white,borderRadius:18,padding:15,marginBottom:12,...Shadows.sm,borderWidth:1,borderColor:Colors.faint},
  cardTop:{flexDirection:'row',gap:12,marginBottom:8,alignItems:'center'},
  cardEmoji:{width:46,height:46,borderRadius:13,backgroundColor:Colors.paper,alignItems:'center',justifyContent:'center'},
  cardTitle:{fontSize:14,fontWeight:'700',color:Colors.ink,lineHeight:20},
  cardExcerpt:{fontSize:12,color:Colors.muted,lineHeight:19,marginBottom:8},
  cardContent:{fontSize:13,color:Colors.charcoal,lineHeight:22,marginBottom:10,paddingTop:4,borderTopWidth:1,borderTopColor:Colors.faint},
  cardFooter:{flexDirection:'row',alignItems:'center',gap:4},
  cardTime:{fontSize:11,color:Colors.muted,flex:1},cardCta:{fontSize:12,color:Colors.primary,fontWeight:'800'},
});
