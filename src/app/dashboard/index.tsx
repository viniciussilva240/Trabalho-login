import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

type CardBimestre = {
  titulo: string;
  descricao: string;
  rota: string;
  icone: keyof typeof MaterialIcons.glyphMap;
  cor: string;
  corFundo: string;
  destaque?: boolean; // faixa dourada
};

const bimestres: CardBimestre[] = [
  {
    titulo: 'Trabalho Mobile — 4º Bimestre',
    descricao: 'Clientes e Técnicos com CRUD completo via Axios',
    rota: '/crud_api/login',
    icone: 'storage',
    cor: '#1565C0',
    corFundo: '#e8f0fe',
    destaque: true,
  },
  {
    titulo: '3º Bimestre',
    descricao: 'Todas as atividades do 3º Bimestre',
    rota: '/Cadastro_Contato',
    icone: 'contacts',
    cor: '#3F2FBF',
    corFundo: '#ede9fe',
  },
  {
    titulo: 'Adega Preferida',
    descricao: 'App de vinhos com catálogo e contato',
    rota: '/adega',
    icone: 'wine-bar',
    cor: '#6B0000',
    corFundo: '#fdf2f2',
  },
  {
    titulo: 'Lanchonete',
    descricao: 'Lanchonete do IFRO — Stack Navigator',
    rota: '/lanchonete',
    icone: 'fastfood',
    cor: '#1976D2',
    corFundo: '#e3f2fd',
  },
  {
    titulo: 'Lanchonete Drawer',
    descricao: 'Lanchonete do IFRO — Drawer Navigator',
    rota: '/lanchonete_drawer',
    icone: 'menu',
    cor: '#00796B',
    corFundo: '#e0f2f1',
  },
  {
    titulo: 'API',
    descricao: 'Proprietários via GET',
    rota: '/tela_api',
    icone: 'api',
    cor: '#0d7c3d',
    corFundo: '#e8f5e9',
  },
];

export default function Dashboard() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Atividades</Text>
        <Text style={styles.headerSubtitulo}>Selecione o bimestre</Text>
      </View>

      <ScrollView contentContainerStyle={styles.conteudo}>
        {bimestres.map(b => (
          <TouchableOpacity
            key={b.titulo}
            activeOpacity={0.85}
            onPress={() => router.push(b.rota as any)}
            style={b.destaque ? styles.destaqueWrapper : null}
          >
            {/* faixa dourada apenas no card destaque */}
            {b.destaque && (
              <View style={styles.faixaDourada}>
                <MaterialIcons name="star" size={13} color="#92400e" />
                <Text style={styles.faixaTexto}>TRABALHO DO BIMESTRE</Text>
                <MaterialIcons name="star" size={13} color="#92400e" />
              </View>
            )}

            <View style={[
              styles.card,
              { backgroundColor: b.corFundo, borderColor: b.destaque ? '#d97706' : b.cor + '44' },
              b.destaque && styles.cardDestaque,
            ]}>
              <View style={[styles.cardIcone, { backgroundColor: b.cor }]}>
                <MaterialIcons name={b.icone} size={32} color="#fff" />
              </View>
              <View style={styles.cardTexto}>
                <Text style={[styles.cardTitulo, { color: b.cor }]}>{b.titulo}</Text>
                <Text style={styles.cardDescricao}>{b.descricao}</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color={b.cor} />
            </View>

            {b.destaque && <View style={styles.faixaDouradaBottom} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f8',
  },
  header: {
    backgroundColor: '#3F2FBF',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  headerTitulo: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitulo: {
    color: '#c4b5fd',
    fontSize: 15,
    marginTop: 4,
  },
  conteudo: {
    padding: 20,
    gap: 16,
    paddingBottom: 40,
  },
  // ── destaque dourado ──────────────────────────
  destaqueWrapper: {
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#d97706',
    overflow: 'hidden',
    shadowColor: '#d97706',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  faixaDourada: {
    backgroundColor: '#fbbf24',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  faixaTexto: {
    color: '#92400e',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  faixaDouradaBottom: {
    backgroundColor: '#fbbf24',
    height: 5,
  },
  cardDestaque: {
    borderRadius: 0,
    borderWidth: 0,
    shadowOpacity: 0,
    elevation: 0,
  },
  // ── card normal ───────────────────────────────
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardIcone: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardTexto: {
    flex: 1,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardDescricao: {
    fontSize: 13,
    color: '#666',
    marginTop: 3,
  },
});
