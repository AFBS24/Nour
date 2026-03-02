import { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useUserStore } from '../../stores/userStore';
import { Colors, Shadows } from '../../constants/colors';

const MENU = [
  { icon:'notifications-outline', label:'Notifications', sub:'Rappels de prière' },
  { icon:'moon-outline', label:'Mode nuit', sub:'Interface sombre' },
  { icon:'language-outline', label:'Langue', sub:'Français' },
  { icon:'shield-checkmark-outline', label:'Confidentialité', sub:'Données personnelles' },
  { icon:'help-circle-outline', label:'Aide', sub:'FAQ & support' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useUserStore();

  const handleLogout = () => {
    Alert.alert('Déconnexion','Veux-tu vraiment te déconnecter ?',[
      { text:'Annuler', style:'cancel' },
      { text:'Déconnexion', style:'destructive', onPress: async () => {
        await logout();
        router.replace('/(auth)/login');
      }},
    ]);
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[Colors.deep, Colors.forest, Colors.primary]} style={s.header}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{user?.displayName?.charAt(0)?.toUpperCase() || '?'}</Text>
          </View>
          <Text style={s.name}>{user?.displayName || 'Utilisateur'}</Text>
          <Text style={s.email}>{user?.email || ''}</Text>
          <LinearGradient colors={[Colors.goldDark, Colors.gold]} style={s.premiumBadge}>
            <Text style={s.premiumText}>✦ Membre NOUR</Text>
          </LinearGradient>
        </LinearGradient>

        <View style={s.content}>
          <View style={s.statsCard}>
            {[{v:'5',l:'Jours streak',e:'🔥'},{v:'142',l:'Dhikr total',e:'📿'},{v:'80%',l:'Objectifs',e:'✅'}].map((st,i)=>(
              <View key={st.l} style={[s.stat, i<2&&s.statBorder]}>
                <Text style={s.statE}>{st.e}</Text>
                <Text style={s.statV}>{st.v}</Text>
                <Text style={s.statL}>{st.l}</Text>
              </View>
            ))}
          </View>

          <Text style={s.sectionTitle}>Paramètres</Text>
          <View style={s.menuCard}>
            {MENU.map((item, i) => (
              <TouchableOpacity key={item.label} style={[s.menuRow, i<MENU.length-1&&s.menuBorder]}>
                <View style={s.menuIcon}>
                  <Ionicons name={item.icon as any} size={20} color={Colors.primary} />
                </View>
                <View style={{flex:1}}>
                  <Text style={s.menuLabel}>{item.label}</Text>
                  <Text style={s.menuSub}>{item.sub}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.faint} />
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={18} color={Colors.error} />
            <Text style={s.logoutText}>Se déconnecter</Text>
          </TouchableOpacity>
          <View style={{height:30}}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:Colors.cream},
  header:{alignItems:'center',paddingTop:20,paddingBottom:28},
  avatar:{width:80,height:80,borderRadius:40,backgroundColor:'rgba(255,255,255,0.2)',alignItems:'center',justifyContent:'center',marginBottom:12,borderWidth:3,borderColor:Colors.goldLight},
  avatarText:{fontSize:32,fontWeight:'900',color:Colors.white},
  name:{fontSize:22,fontWeight:'800',color:Colors.white,marginBottom:4},
  email:{fontSize:13,color:'rgba(255,255,255,0.55)',marginBottom:12},
  premiumBadge:{borderRadius:20,paddingHorizontal:16,paddingVertical:6},
  premiumText:{fontSize:12,fontWeight:'800',color:Colors.white},
  content:{padding:16},
  statsCard:{flexDirection:'row',backgroundColor:Colors.white,borderRadius:18,marginBottom:22,...Shadows.sm,borderWidth:1,borderColor:Colors.faint},
  stat:{flex:1,paddingVertical:16,alignItems:'center'},statBorder:{borderRightWidth:1,borderRightColor:Colors.faint},
  statE:{fontSize:18,marginBottom:4},statV:{fontSize:20,fontWeight:'900',color:Colors.ink},statL:{fontSize:9,color:Colors.muted,fontWeight:'700',textTransform:'uppercase',textAlign:'center',marginTop:2},
  sectionTitle:{fontSize:15,fontWeight:'800',color:Colors.ink,marginBottom:12},
  menuCard:{backgroundColor:Colors.white,borderRadius:18,...Shadows.sm,borderWidth:1,borderColor:Colors.faint,marginBottom:16},
  menuRow:{flexDirection:'row',alignItems:'center',gap:12,paddingHorizontal:16,paddingVertical:14},
  menuBorder:{borderBottomWidth:1,borderBottomColor:Colors.faint},
  menuIcon:{width:38,height:38,borderRadius:11,backgroundColor:Colors.primary+'15',alignItems:'center',justifyContent:'center'},
  menuLabel:{fontSize:14,fontWeight:'700',color:Colors.ink},menuSub:{fontSize:11,color:Colors.muted,marginTop:1},
  logoutBtn:{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8,backgroundColor:Colors.white,borderRadius:16,paddingVertical:15,borderWidth:1.5,borderColor:Colors.error+'40',...Shadows.sm},
  logoutText:{fontSize:15,fontWeight:'800',color:Colors.error},
});
