import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { authService } from '../../services/authService';
import { useUserStore } from '../../stores/userStore';
import { Colors } from '../../constants/colors';

export default function RegisterScreen() {
  const router = useRouter();
  const { setUser } = useUserStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) { Alert.alert('Erreur','Remplis tous les champs'); return; }
    if (password.length < 6) { Alert.alert('Erreur','Mot de passe minimum 6 caractères'); return; }
    setLoading(true);
    try {
      const user = await authService.register(email, password, name);
      setUser(user);
      router.replace('/(tabs)');
    } catch (e: any) {
      Alert.alert('Erreur', e.message || 'Erreur inscription');
    } finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView>
        <LinearGradient colors={[Colors.deep, Colors.primary]} style={s.header}>
          <Text style={s.logo}>☽ NOUR</Text>
          <Text style={s.subtitle}>Rejoins la communauté</Text>
        </LinearGradient>
        <View style={s.form}>
          <Text style={s.title}>Créer un compte</Text>
          <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Prénom" placeholderTextColor={Colors.muted} />
          <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" placeholderTextColor={Colors.muted} />
          <TextInput style={s.input} value={password} onChangeText={setPassword} placeholder="Mot de passe (min. 6 caractères)" secureTextEntry placeholderTextColor={Colors.muted} />
          <TouchableOpacity style={s.btn} onPress={handleRegister} disabled={loading}>
            <LinearGradient colors={[Colors.primary, Colors.mid]} style={s.btnGrad}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Créer mon compte</Text>}
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.back()} style={s.link}>
            <Text style={s.linkText}>Déjà un compte ? <Text style={{ color:Colors.gold, fontWeight:'700' }}>Se connecter</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:Colors.cream },
  header: { height:200, alignItems:'center', justifyContent:'center', borderBottomLeftRadius:32, borderBottomRightRadius:32 },
  logo: { fontSize:40, color:Colors.goldLight, fontWeight:'900' },
  subtitle: { fontSize:14, color:'rgba(255,255,255,0.6)', marginTop:4 },
  form: { padding:28 },
  title: { fontSize:24, fontWeight:'800', color:Colors.ink, marginBottom:20 },
  input: { backgroundColor:Colors.white, borderRadius:14, padding:15, fontSize:15, color:Colors.ink, marginBottom:14, borderWidth:1.5, borderColor:Colors.faint },
  btn: { borderRadius:14, overflow:'hidden', marginBottom:16, marginTop:6 },
  btnGrad: { padding:16, alignItems:'center' },
  btnText: { fontSize:16, fontWeight:'800', color:Colors.white },
  link: { alignItems:'center' },
  linkText: { fontSize:14, color:Colors.muted },
});
