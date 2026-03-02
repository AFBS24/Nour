import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { format } from 'date-fns';
import { useObjectivesStore, Objective } from '../../stores/objectivesStore';
import { useUserStore } from '../../stores/userStore';
import { Colors, Shadows } from '../../constants/colors';

const CATS: { id: Objective['category']; label: string; emoji: string; color: string; bg: string }[] = [
  { id:'salat',   label:'Salat',   emoji:'🕌', color:Colors.primary, bg:'#E8F5EC' },
  { id:'doua',    label:'Doua',    emoji:'🤲', color:'#6D28D9',      bg:'#EDE9FE' },
  { id:'dhikr',   label:'Dhikr',   emoji:'📿', color:Colors.goldDark,bg:'#FEF3C7' },
  { id:'lecture', label:'Lecture', emoji:'📖', color:'#1D4ED8',      bg:'#DBEAFE' },
  { id:'custom',  label:'Autre',   emoji:'⭐', color:'#B91C1C',      bg:'#FEE2E2' },
];
const DAYS = ['L','M','M','J','V','S','D'];

export default function ObjectivesScreen() {
  const { user } = useUserStore();
  const { objectives, completionRate, load, toggle, add, remove } = useObjectivesStore();
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState<Objective['category']>('custom');
  const uid = user?.uid || '';
  const streak = 5;
  const weekActivity = [true, true, false, true, true, true, false];

  useEffect(() => { load(uid); }, [uid]);

  const handleToggle = async (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await toggle(uid, id);
  };

  const handleAdd = async () => {
    if (!newTitle.trim()) { Alert.alert('Erreur','Entrez un objectif'); return; }
    await add(uid, newTitle.trim(), newCat);
    setNewTitle(''); setNewCat('custom'); setShowModal(false);
  };

  const done = objectives.filter(o=>o.isDone).length;

  return (
    <SafeAreaView style={s.container}>
      <LinearGradient colors={['#1D3A5F','#2563EB']} style={s.header}>
        <View style={s.headerTop}>
          <View>
            <Text style={s.title}>Mes objectifs</Text>
            <Text style={s.sub}>{format(new Date(),'EEEE d MMMM')}</Text>
          </View>
          <LinearGradient colors={['#F59E0B','#D97706']} style={s.streak}>
            <Text style={s.streakLabel}>Streak</Text>
            <Text style={s.streakVal}>🔥 {streak}j</Text>
          </LinearGradient>
        </View>
        <View style={s.weekRow}>
          {DAYS.map((d,i)=>(
            <View key={i} style={s.weekDay}>
              <View style={[s.weekDot, weekActivity[i]&&s.weekDotActive]}>
                {weekActivity[i]&&<Text style={s.weekCheck}>✓</Text>}
              </View>
              <Text style={s.weekLabel}>{d}</Text>
            </View>
          ))}
        </View>
        <View style={s.progRow}>
          <Text style={s.progText}>{done}/{objectives.length} accomplis</Text>
          <Text style={s.progPct}>{completionRate}%</Text>
        </View>
        <View style={s.progBar}><View style={[s.progFill, {width:`${completionRate}%` as any}]}/></View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{padding:14}}>
          {objectives.length===0 ? (
            <View style={s.empty}><Text style={s.emptyE}>🌱</Text><Text style={s.emptyT}>Aucun objectif</Text><Text style={s.emptyS}>Commence par en ajouter un !</Text></View>
          ) : objectives.map((obj,i)=>{
            const cat = CATS.find(c=>c.id===obj.category)||CATS[4];
            return (
              <TouchableOpacity key={obj.id} style={[s.objCard, {borderColor:obj.isDone?cat.color+'30':Colors.faint}]} onPress={()=>handleToggle(obj.id)} onLongPress={()=>{Alert.alert('Supprimer',`Supprimer "${obj.title}" ?`,[{text:'Annuler',style:'cancel'},{text:'Supprimer',style:'destructive',onPress:()=>remove(uid,obj.id)}])}} activeOpacity={0.8}>
                <View style={[s.check, obj.isDone&&{backgroundColor:cat.color,borderColor:cat.color}]}>
                  {obj.isDone&&<Ionicons name="checkmark" size={14} color={Colors.white}/>}
                </View>
                <View style={{flex:1}}>
                  <Text style={[s.objTitle, obj.isDone&&s.objDone]}>{obj.title}</Text>
                  <View style={[s.catBadge,{backgroundColor:cat.bg}]}>
                    <Text style={s.catEmoji}>{cat.emoji}</Text>
                    <Text style={[s.catLabel,{color:cat.color}]}>{cat.label}</Text>
                  </View>
                </View>
                {obj.isDone?<View style={[s.donePill,{backgroundColor:cat.bg}]}><Text style={[s.donePillText,{color:cat.color}]}>Fait ✓</Text></View>:<View style={s.pending}/>}
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity style={s.addBtn} onPress={()=>setShowModal(true)}>
            <LinearGradient colors={['#2563EB','#1D4ED8']} style={s.addGrad}>
              <Ionicons name="add" size={22} color={Colors.white}/>
              <Text style={s.addText}>Ajouter un objectif</Text>
            </LinearGradient>
          </TouchableOpacity>
          <View style={{height:20}}/>
        </View>
      </ScrollView>

      <Modal visible={showModal} transparent animationType="slide">
        <View style={s.modalOverlay}>
          <View style={s.modalBox}>
            <View style={s.handle}/>
            <Text style={s.modalTitle}>Nouvel objectif</Text>
            <TextInput style={s.modalInput} value={newTitle} onChangeText={setNewTitle} placeholder="Ex: Lire 5 min du Coran..." placeholderTextColor={Colors.muted} autoFocus/>
            <Text style={s.modalLabel}>CATÉGORIE</Text>
            <View style={s.catsRow}>
              {CATS.map(cat=>(
                <TouchableOpacity key={cat.id} style={[s.catChip, newCat===cat.id&&{backgroundColor:cat.bg,borderColor:cat.color}]} onPress={()=>setNewCat(cat.id)}>
                  <Text>{cat.emoji}</Text>
                  <Text style={[s.catChipLabel, newCat===cat.id&&{color:cat.color,fontWeight:'700'}]}>{cat.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={s.modalBtns}>
              <TouchableOpacity style={s.cancelBtn} onPress={()=>setShowModal(false)}><Text style={s.cancelText}>Annuler</Text></TouchableOpacity>
              <TouchableOpacity style={s.confirmBtn} onPress={handleAdd}>
                <LinearGradient colors={['#2563EB','#1D4ED8']} style={s.confirmGrad}><Text style={s.confirmText}>Ajouter</Text></LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:Colors.cream},
  header:{paddingHorizontal:18,paddingTop:16,paddingBottom:22},
  headerTop:{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16},
  title:{fontSize:24,fontWeight:'800',color:Colors.white},sub:{fontSize:11,color:'rgba(255,255,255,0.5)',marginTop:2,textTransform:'capitalize'},
  streak:{borderRadius:14,paddingHorizontal:12,paddingVertical:7,alignItems:'center',...Shadows.gold},
  streakLabel:{fontSize:9,color:'rgba(255,255,255,0.75)',fontWeight:'700',textTransform:'uppercase'},
  streakVal:{fontSize:17,fontWeight:'900',color:Colors.white,lineHeight:20},
  weekRow:{flexDirection:'row',gap:5,marginBottom:16},weekDay:{flex:1,alignItems:'center'},
  weekDot:{width:'100%',aspectRatio:1,borderRadius:100,backgroundColor:'rgba(255,255,255,0.12)',alignItems:'center',justifyContent:'center',marginBottom:4},
  weekDotActive:{backgroundColor:Colors.goldLight},weekCheck:{fontSize:10,color:Colors.goldDark,fontWeight:'800'},
  weekLabel:{fontSize:9,color:'rgba(255,255,255,0.45)',fontWeight:'700'},
  progRow:{flexDirection:'row',justifyContent:'space-between',marginBottom:8},
  progText:{fontSize:12,color:'rgba(255,255,255,0.7)',fontWeight:'600'},progPct:{fontSize:14,color:Colors.white,fontWeight:'800'},
  progBar:{height:6,backgroundColor:'rgba(255,255,255,0.2)',borderRadius:3,overflow:'hidden'},
  progFill:{height:'100%',backgroundColor:Colors.white,borderRadius:3},
  objCard:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:Colors.white,borderRadius:16,padding:14,marginBottom:9,...Shadows.sm,borderWidth:1.5},
  check:{width:24,height:24,borderRadius:8,borderWidth:2,borderColor:Colors.faint,alignItems:'center',justifyContent:'center',flexShrink:0},
  objTitle:{fontSize:14,fontWeight:'600',color:Colors.ink,marginBottom:5},objDone:{textDecorationLine:'line-through',color:Colors.muted},
  catBadge:{flexDirection:'row',alignItems:'center',gap:4,borderRadius:8,paddingHorizontal:8,paddingVertical:3,alignSelf:'flex-start'},
  catEmoji:{fontSize:10},catLabel:{fontSize:10,fontWeight:'600'},
  donePill:{borderRadius:20,paddingHorizontal:10,paddingVertical:4},donePillText:{fontSize:11,fontWeight:'800'},
  pending:{width:22,height:22,borderRadius:11,borderWidth:2,borderColor:Colors.faint},
  empty:{alignItems:'center',paddingVertical:50},emptyE:{fontSize:48,marginBottom:12},emptyT:{fontSize:16,fontWeight:'700',color:Colors.ink,marginBottom:5},emptyS:{fontSize:13,color:Colors.muted},
  addBtn:{borderRadius:16,overflow:'hidden',...Shadows.md,marginTop:4},
  addGrad:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,paddingVertical:15},addText:{fontSize:15,fontWeight:'800',color:Colors.white},
  modalOverlay:{flex:1,backgroundColor:'rgba(0,0,0,0.5)',justifyContent:'flex-end'},
  modalBox:{backgroundColor:Colors.white,borderTopLeftRadius:28,borderTopRightRadius:28,padding:24,paddingBottom:36},
  handle:{width:40,height:4,backgroundColor:Colors.faint,borderRadius:2,alignSelf:'center',marginBottom:20},
  modalTitle:{fontSize:20,fontWeight:'800',color:Colors.ink,marginBottom:16},
  modalInput:{backgroundColor:Colors.cream,borderRadius:13,paddingHorizontal:16,paddingVertical:14,fontSize:15,color:Colors.ink,borderWidth:1.5,borderColor:Colors.primary,marginBottom:20},
  modalLabel:{fontSize:10,fontWeight:'800',color:Colors.muted,letterSpacing:0.8,marginBottom:10},
  catsRow:{flexDirection:'row',flexWrap:'wrap',gap:8,marginBottom:24},
  catChip:{flexDirection:'row',alignItems:'center',gap:5,paddingHorizontal:12,paddingVertical:9,borderRadius:12,backgroundColor:Colors.paper,borderWidth:1.5,borderColor:Colors.faint},
  catChipLabel:{fontSize:12,color:Colors.muted,fontWeight:'500'},
  modalBtns:{flexDirection:'row',gap:12},
  cancelBtn:{flex:1,paddingVertical:14,borderRadius:13,alignItems:'center',backgroundColor:Colors.cream,borderWidth:1,borderColor:Colors.faint},cancelText:{fontSize:15,fontWeight:'700',color:Colors.muted},
  confirmBtn:{flex:2,borderRadius:13,overflow:'hidden',...Shadows.md},confirmGrad:{paddingVertical:14,alignItems:'center'},confirmText:{fontSize:15,fontWeight:'800',color:Colors.white},
});
