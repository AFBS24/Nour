import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

function Icon({ name, focused }: { name: any; focused: boolean }) {
  return (
    <View style={[s.icon, focused && s.iconActive]}>
      <Ionicons name={name} size={22} color={focused ? Colors.primary : Colors.muted} />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: s.bar,
      tabBarLabelStyle: s.label,
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.muted,
    }}>
      <Tabs.Screen name="index" options={{ title:'Accueil', tabBarIcon:({focused})=><Icon name={focused?'home':'home-outline'} focused={focused}/> }} />
      <Tabs.Screen name="emotions" options={{ title:'Émotions', tabBarIcon:({focused})=><Icon name={focused?'heart':'heart-outline'} focused={focused}/> }} />
      <Tabs.Screen name="tasbih" options={{ title:'Tasbih', tabBarIcon:({focused})=><Icon name={focused?'radio-button-on':'radio-button-off'} focused={focused}/> }} />
      <Tabs.Screen name="objectives" options={{ title:'Objectifs', tabBarIcon:({focused})=><Icon name={focused?'checkmark-circle':'checkmark-circle-outline'} focused={focused}/> }} />
      <Tabs.Screen name="elevation" options={{ title:'Élévation', tabBarIcon:({focused})=><Icon name={focused?'book':'book-outline'} focused={focused}/> }} />
    </Tabs>
  );
}

const s = StyleSheet.create({
  bar: { backgroundColor:Colors.white, borderTopColor:Colors.faint, height:64, paddingBottom:8, paddingTop:6, shadowColor:Colors.deep, shadowOffset:{width:0,height:-4}, shadowOpacity:0.06, shadowRadius:12, elevation:10 },
  label: { fontSize:10, fontWeight:'700' },
  icon: { alignItems:'center', paddingHorizontal:10, paddingVertical:4, borderRadius:10 },
  iconActive: { backgroundColor: Colors.primary + '18' },
});
