import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { authService } from '../../services/authService';
import { Colors } from '../../constants/colors';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!email) { Alert.alert('Erreur','Entre ton email'); return; }
    setLoading(true);
    try {
      await authService.resetPassword(email);
      Alert.alert('Email envoyé','Vérifie ta boîte mail', [{ text:'OK', onPress:()=>router.back() }]);
    } catch(e) {
      Alert.alert('Erreur','Email non trouvé');
    } finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={s.container}>
      <LinearGradient colors={[Colors.deep, Colors.primary]} style={s.header}>
        <Text style={s.logo}>☽ NOUR</Text>
        <Text style={s.sub}>Réinitialisation</Text>
      </LinearGradient>
      <View style={s.form}>
        <Text style={s.title}>Mot de passe oublié ?</Text>
        <Text style={s.desc}>Entre ton email et on t'envoie un lien de réinitialisation.</Text>
        <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" placeholderTextColor={Colors.muted}/>
        <TouchableOpacity style={s.btn} onPress={handleReset} disabled={loading}>
          <LinearGradient colors={[Colors.primary, Colors.mid]} style={s.btnGrad}>
            {loading ? <ActivityIndicator color="#fff"/> : <Text style={s.btnText}>Envoyer le lien</Text>}
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>router.back()} style={s.back}>
          <Text style={s.backText}>← Retour</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container:{flex:1,backgroundColor:Colors.cream},
  header:{height:200,alignItems:'center',justifyContent:'center',borderBottomLeftRadius:32,borderBottomRightRadius:32},
  logo:{fontSize:40,color:Colors.goldLight,fontWeight:'900'},sub:{fontSize:14,color:'rgba(255,255,255,0.55)',marginTop:4},
  form:{padding:28,paddingTop:32},
  title:{fontSize:24,fontWeight:'800',color:Colors.ink,marginBottom:10},
  desc:{fontSize:14,color:Colors.muted,marginBottom:24,lineHeight:21},
  input:{backgroundColor:Colors.white,borderRadius:14,padding:15,fontSize:15,color:Colors.ink,marginBottom:14,borderWidth:1.5,borderColor:Colors.faint},
  btn:{borderRadius:14,overflow:'hidden',marginBottom:16},btnGrad:{padding:16,alignItems:'center'},btnText:{fontSize:16,fontWeight:'800',color:Colors.white},
  back:{alignItems:'center'},backText:{fontSize:14,color:Colors.muted},
});
