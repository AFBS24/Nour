import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { authService } from '../../services/authService';
import { useUserStore } from '../../stores/userStore';
import { Colors } from '../../constants/colors';

export default function LoginScreen() {
  const router = useRouter();
  const { setUser } = useUserStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert('Erreur', 'Remplis tous les champs'); return; }
    setLoading(true);
    try {
      const user = await authService.login(email, password);
      setUser(user);
      router.replace('/(tabs)');
    } catch (e: any) {
      Alert.alert('Erreur', 'Email ou mot de passe incorrect');
    } finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={s.container}>
      <LinearGradient colors={[Colors.deep, Colors.forest, Colors.primary]} style={s.header}>
        <Text style={s.logo}>☽ NOUR</Text>
        <Text style={s.subtitle}>Foi & Élévation</Text>
      </LinearGradient>
      <View style={s.form}>
        <Text style={s.title}>Connexion</Text>
        <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" placeholderTextColor={Colors.muted} />
        <TextInput style={s.input} value={password} onChangeText={setPassword} placeholder="Mot de passe" secureTextEntry placeholderTextColor={Colors.muted} />
        <TouchableOpacity style={s.btn} onPress={handleLogin} disabled={loading}>
          <LinearGradient colors={[Colors.primary, Colors.mid]} style={s.btnGrad}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Se connecter</Text>}
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/(auth)/register')} style={s.link}>
          <Text style={s.linkText}>Pas encore de compte ? <Text style={{ color: Colors.gold, fontWeight:'700' }}>S'inscrire</Text></Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:Colors.cream },
  header: { flex:1, alignItems:'center', justifyContent:'center', borderBottomLeftRadius:32, borderBottomRightRadius:32 },
  logo: { fontSize:48, color:Colors.goldLight, fontWeight:'900', marginBottom:8 },
  subtitle: { fontSize:16, color:'rgba(255,255,255,0.6)', fontWeight:'500' },
  form: { flex:1.2, padding:28, justifyContent:'center' },
  title: { fontSize:26, fontWeight:'800', color:Colors.ink, marginBottom:24 },
  input: { backgroundColor:Colors.white, borderRadius:14, padding:15, fontSize:15, color:Colors.ink, marginBottom:14, borderWidth:1.5, borderColor:Colors.faint },
  btn: { borderRadius:14, overflow:'hidden', marginBottom:16, marginTop:6 },
  btnGrad: { padding:16, alignItems:'center' },
  btnText: { fontSize:16, fontWeight:'800', color:Colors.white },
  link: { alignItems:'center' },
  linkText: { fontSize:14, color:Colors.muted },
});
