import { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, ActivityIndicator, Alert, Modal, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { tecnicosService, type Tecnico } from '../../services/tecnicosService';

export default function TecnicosTela() {
  const [tecnicos, setTecnicos] = useState<Tecnico[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Tecnico | null>(null);
  const [nome, setNome] = useState('');
  const [salvando, setSalvando] = useState(false);

  // ── GET ──────────────────────────────────────────────
  async function listar() {
    setCarregando(true);
    try {
      const res = await tecnicosService.listar();
      const dados = Array.isArray(res.data) ? res.data : (res.data as any).value ?? [];
      setTecnicos(dados);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar os técnicos.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => { listar(); }, []);

  // ── POST / PUT ────────────────────────────────────────
  async function salvar() {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'O nome do técnico é obrigatório.');
      return;
    }
    setSalvando(true);
    try {
      if (editando?.id) {
        const res = await tecnicosService.atualizar(editando.id, { nome });
        const msg = (res.data as any)?.mensagem ?? 'Técnico atualizado!';
        Alert.alert('Sucesso', msg);
      } else {
        const res = await tecnicosService.criar({ nome });
        const msg = (res.data as any)?.mensagem ?? 'Técnico cadastrado!';
        Alert.alert('Sucesso', msg);
      }
      setModalVisivel(false);
      setEditando(null);
      setNome('');
      listar();
    } catch (err: any) {
      const msg = err?.response?.data?.mensagem
        ?? err?.response?.data?.message
        ?? err?.message
        ?? 'Não foi possível salvar o técnico.';
      Alert.alert('Erro', msg);
    } finally {
      setSalvando(false);
    }
  }

  // ── DELETE ────────────────────────────────────────────
  async function executarDelete(tecnico: Tecnico) {
    try {
      const res = await tecnicosService.deletar(tecnico.id!);
      const msg = (res.data as any)?.mensagem ?? 'Técnico excluído!';
      Alert.alert('Sucesso', msg);
      listar();
    } catch (err: any) {
      const msg = err?.response?.data?.mensagem
        ?? err?.response?.data?.message
        ?? err?.message
        ?? 'Não foi possível excluir.';
      Alert.alert('Erro', msg);
    }
  }

  function confirmarDelete(tecnico: Tecnico) {
    if (Platform.OS === 'web') {
      if (window.confirm(`Deseja excluir "${tecnico.nome}"?`)) {
        executarDelete(tecnico);
      }
      return;
    }
    Alert.alert(
      'Excluir Técnico',
      `Deseja excluir "${tecnico.nome}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: () => executarDelete(tecnico) },
      ]
    );
  }

  function abrirEditar(tecnico: Tecnico) {
    setEditando(tecnico);
    setNome(tecnico.nome);
    setModalVisivel(true);
  }

  function abrirNovo() {
    setEditando(null);
    setNome('');
    setModalVisivel(true);
  }

  // ── RENDER ────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar style="light" />

      <TouchableOpacity style={styles.botaoNovo} onPress={abrirNovo}>
        <MaterialIcons name="add" size={20} color="#fff" />
        <Text style={styles.botaoNovoTexto}>Novo Técnico</Text>
      </TouchableOpacity>

      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#1565C0" />
          <Text style={styles.carregandoTexto}>Carregando...</Text>
        </View>
      ) : (
        <FlatList
          data={tecnicos}
          keyExtractor={item => item.id!.toString()}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={<Text style={styles.vazio}>Nenhum técnico encontrado.</Text>}
          ListHeaderComponent={
            <Text style={styles.contador}>{tecnicos.length} técnico(s)</Text>
          }
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <View style={styles.cardIcone}>
                <MaterialIcons name="engineering" size={24} color="#1565C0" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardNome}>{item.nome}</Text>
                <Text style={styles.cardSub}>ID: {item.id}  •  #{index + 1}</Text>
              </View>
              <View style={styles.acoes}>
                <TouchableOpacity onPress={() => abrirEditar(item)} style={styles.btnEditar}>
                  <MaterialIcons name="edit" size={20} color="#1565C0" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => confirmarDelete(item)} style={styles.btnDeletar}>
                  <MaterialIcons name="delete" size={20} color="#dc2626" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      {/* MODAL POST / PUT */}
      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>
                {editando ? 'Editar Técnico' : 'Novo Técnico'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisivel(false)}>
                <MaterialIcons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Nome *</Text>
            <TextInput
              style={styles.input}
              placeholder="Nome do técnico"
              placeholderTextColor="#aaa"
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
            />

            <TouchableOpacity
              style={[styles.botaoSalvar, salvando && { opacity: 0.7 }]}
              onPress={salvar}
              disabled={salvando}
            >
              {salvando
                ? <ActivityIndicator color="#fff" />
                : <Text style={styles.botaoSalvarTexto}>
                    {editando ? 'Atualizar' : 'Cadastrar'}
                  </Text>
              }
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' },
  botaoNovo: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#1565C0', margin: 16, borderRadius: 10,
    paddingVertical: 13, gap: 6,
  },
  botaoNovoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  carregandoTexto: { color: '#64748b', fontSize: 14 },
  lista: { paddingHorizontal: 16, paddingBottom: 40 },
  contador: { fontSize: 12, color: '#94a3b8', marginBottom: 8, fontWeight: '600', textTransform: 'uppercase' },
  vazio: { textAlign: 'center', color: '#aaa', marginTop: 40, fontSize: 15 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 12, padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: '#e2e8f0',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 3, elevation: 1,
  },
  cardIcone: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#e8f0fe', alignItems: 'center',
    justifyContent: 'center', marginRight: 12,
  },
  cardInfo: { flex: 1 },
  cardNome: { fontSize: 15, fontWeight: 'bold', color: '#1e293b', marginBottom: 3 },
  cardSub: { fontSize: 12, color: '#64748b' },
  acoes: { flexDirection: 'row', gap: 6 },
  btnEditar: { padding: 6, backgroundColor: '#e8f0fe', borderRadius: 8 },
  btnDeletar: { padding: 6, backgroundColor: '#fee2e2', borderRadius: 8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalBox: {
    backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20,
    padding: 20,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitulo: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 6 },
  input: {
    backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0',
    borderRadius: 8, padding: 12, fontSize: 15, color: '#1e293b',
  },
  botaoSalvar: {
    backgroundColor: '#1565C0', borderRadius: 10,
    paddingVertical: 14, alignItems: 'center', marginTop: 20,
  },
  botaoSalvarTexto: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
