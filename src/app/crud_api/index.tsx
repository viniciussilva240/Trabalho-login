import { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useCrudAuth } from '../../context/CrudAuthContext';

type Rota = {
  titulo: string;
  descricao: string;
  rota: string;
  icone: keyof typeof MaterialIcons.glyphMap;
};

const ROTAS: Rota[] = [
  {
    titulo: 'Clientes',
    descricao: 'Gerenciar cadastro de clientes',
    rota: '/crud_api/clientes',
    icone: 'people',
  },
  {
    titulo: 'Técnicos',
    descricao: 'Gerenciar cadastro de técnicos',
    rota: '/crud_api/tecnicos',
    icone: 'engineering',
  },
];

export default function CrudApiHome() {
  const { logado, logout } = useCrudAuth();

  useEffect(() => {
    if (!logado) {
      router.replace('/crud_api/login' as any);
    }
  }, [logado]);

  if (!logado) return null;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar style="light" />
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>API Izaeltec</Text>
        <Text style={styles.subtitulo}>Selecione um recurso para gerenciar</Text>

        {ROTAS.map(r => (
          <TouchableOpacity
            key={r.rota}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => router.push(r.rota as any)}
          >
            <View style={styles.cardIcone}>
              <MaterialIcons name={r.icone} size={30} color="#1565C0" />
            </View>
            <View style={styles.cardTexto}>
              <Text style={styles.cardTitulo}>{r.titulo}</Text>
              <Text style={styles.cardDesc}>{r.descricao}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
          </TouchableOpacity>
        ))}

        {/* Logout */}
        <TouchableOpacity
          style={styles.botaoLogout}
          onPress={() => { logout(); router.replace('/dashboard' as any); }}
        >
          <MaterialIcons name="logout" size={18} color="#dc2626" />
          <Text style={styles.botaoLogoutTexto}>Sair</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' },
  conteudo: { flex: 1, padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#1565C0', marginBottom: 6, marginTop: 10 },
  subtitulo: { fontSize: 14, color: '#64748b', marginBottom: 28 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 14, padding: 18,
    marginBottom: 14, borderWidth: 1, borderColor: '#e2e8f0',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  cardIcone: {
    width: 52, height: 52, borderRadius: 13,
    backgroundColor: '#e8f0fe', alignItems: 'center',
    justifyContent: 'center', marginRight: 14,
  },
  cardTexto: { flex: 1 },
  cardTitulo: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  cardDesc: { fontSize: 13, color: '#64748b', marginTop: 3 },
  botaoLogout: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, marginTop: 'auto', paddingVertical: 14,
    borderRadius: 12, borderWidth: 1, borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  botaoLogoutTexto: { color: '#dc2626', fontWeight: 'bold', fontSize: 15 },
});
