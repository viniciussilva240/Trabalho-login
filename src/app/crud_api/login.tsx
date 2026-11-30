import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Text, View, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { useCrudAuth } from '../../context/CrudAuthContext';

export default function CrudLogin() {
  const { login, erro } = useCrudAuth();
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [carregando, setCarregando] = useState(false);

  async function handleLogin() {
    if (!usuario.trim() || !senha.trim()) return;
    setCarregando(true);
    setTimeout(() => {
      const ok = login(usuario.trim(), senha.trim());
      setCarregando(false);
      if (ok) router.replace('/crud_api' as any);
    }, 600);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.inner}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Ícone */}
        <View style={styles.iconBox}>
          <MaterialIcons name="lock" size={40} color="#1565C0" />
        </View>

        <Text style={styles.titulo}>Acesso Restrito</Text>
        <Text style={styles.subtitulo}>
          Faça login para acessar o gerenciamento de Clientes e Técnicos
        </Text>

        {/* Dica de credenciais */}
        <View style={styles.dicaBox}>
          <MaterialIcons name="info-outline" size={16} color="#1565C0" />
          <Text style={styles.dicaTexto}>
            Usuário: <Text style={styles.dicaBold}>admin</Text>{'  '}
            Senha: <Text style={styles.dicaBold}>admin123</Text>
          </Text>
        </View>

        {/* Campo usuário */}
        <Text style={styles.label}>Usuário</Text>
        <View style={styles.inputBox}>
          <MaterialIcons name="person" size={20} color="#94a3b8" style={styles.inputIcone} />
          <TextInput
            style={styles.input}
            placeholder="Digite o usuário"
            placeholderTextColor="#aaa"
            value={usuario}
            onChangeText={setUsuario}
            autoCapitalize="none"
          />
        </View>

        {/* Campo senha */}
        <Text style={styles.label}>Senha</Text>
        <View style={styles.inputBox}>
          <MaterialIcons name="lock-outline" size={20} color="#94a3b8" style={styles.inputIcone} />
          <TextInput
            style={styles.input}
            placeholder="Digite a senha"
            placeholderTextColor="#aaa"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry={!senhaVisivel}
            autoCapitalize="none"
          />
          <TouchableOpacity onPress={() => setSenhaVisivel(v => !v)} style={styles.olhoBtn}>
            <MaterialIcons
              name={senhaVisivel ? 'visibility-off' : 'visibility'}
              size={20} color="#94a3b8"
            />
          </TouchableOpacity>
        </View>

        {/* Erro */}
        {erro !== '' && (
          <View style={styles.erroBox}>
            <MaterialIcons name="error-outline" size={16} color="#dc2626" />
            <Text style={styles.erroTexto}>{erro}</Text>
          </View>
        )}

        {/* Botão */}
        <TouchableOpacity
          style={[styles.botao, (!usuario || !senha) && styles.botaoDesabilitado]}
          onPress={handleLogin}
          disabled={carregando || !usuario || !senha}
        >
          {carregando
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.botaoTexto}>Entrar</Text>
          }
        </TouchableOpacity>

        {/* Voltar */}
        <TouchableOpacity onPress={() => router.back()} style={styles.voltarBtn}>
          <MaterialIcons name="arrow-back" size={18} color="#64748b" />
          <Text style={styles.voltarTexto}>Voltar ao Dashboard</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' },
  inner: {
    flex: 1, justifyContent: 'center',
    padding: 28,
  },
  iconBox: {
    width: 80, height: 80, borderRadius: 24,
    backgroundColor: '#e8f0fe', alignItems: 'center',
    justifyContent: 'center', alignSelf: 'center', marginBottom: 20,
    shadowColor: '#1565C0', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, shadowRadius: 10, elevation: 4,
  },
  titulo: {
    fontSize: 26, fontWeight: 'bold', color: '#1e293b',
    textAlign: 'center', marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14, color: '#64748b', textAlign: 'center',
    lineHeight: 20, marginBottom: 24,
  },
  dicaBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#eff6ff', borderRadius: 10, padding: 12,
    marginBottom: 24, borderWidth: 1, borderColor: '#bfdbfe',
  },
  dicaTexto: { fontSize: 13, color: '#1e40af' },
  dicaBold: { fontWeight: 'bold' },
  label: {
    fontSize: 13, fontWeight: '600', color: '#475569',
    marginBottom: 6, marginTop: 12,
  },
  inputBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0',
    borderRadius: 10, paddingHorizontal: 12,
  },
  inputIcone: { marginRight: 8 },
  input: {
    flex: 1, paddingVertical: 13,
    fontSize: 15, color: '#1e293b',
  },
  olhoBtn: { padding: 4 },
  erroBox: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#fef2f2', borderRadius: 8, padding: 10,
    marginTop: 12, borderWidth: 1, borderColor: '#fecaca',
  },
  erroTexto: { fontSize: 13, color: '#dc2626' },
  botao: {
    backgroundColor: '#1565C0', borderRadius: 12,
    paddingVertical: 15, alignItems: 'center', marginTop: 24,
    shadowColor: '#1565C0', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  botaoDesabilitado: { opacity: 0.5 },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  voltarBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, marginTop: 20,
  },
  voltarTexto: { fontSize: 14, color: '#64748b' },
});
