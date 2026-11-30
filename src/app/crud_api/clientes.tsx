import { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, ActivityIndicator, Alert, Modal, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { clientesService, type Cliente } from '../../services/clientesService';

const VAZIO: Omit<Cliente, 'id'> = {
  nome: '', telefone: '', cpfCnpj: '', email: '',
  rua: '', numero: '', bairro: '', cep: '', observacoes: '',
};

export default function ClientesTela() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Cliente | null>(null);
  const [form, setForm] = useState<Omit<Cliente, 'id'>>(VAZIO);
  const [salvando, setSalvando] = useState(false);

  // ── GET ──────────────────────────────────────────────
  async function listar() {
    setCarregando(true);
    try {
      const res = await clientesService.listar();
      const dados = Array.isArray(res.data) ? res.data : (res.data as any).value ?? [];
      setClientes(dados);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar os clientes.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => { listar(); }, []);

  // ── POST / PUT ────────────────────────────────────────
  async function salvar() {
    if (!form.nome.trim() || !form.telefone.trim()) {
      Alert.alert('Atenção', 'Nome e Telefone são obrigatórios.');
      return;
    }
    setSalvando(true);
    try {
      if (editando?.id) {
        await clientesService.atualizar(editando.id, form);
        Alert.alert('Sucesso', 'Cliente atualizado!');
      } else {
        await clientesService.criar(form);
        Alert.alert('Sucesso', 'Cliente cadastrado!');
      }
      setModalVisivel(false);
      setEditando(null);
      setForm(VAZIO);
      listar();
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar o cliente.');
    } finally {
      setSalvando(false);
    }
  }

  // ── DELETE ────────────────────────────────────────────
  function confirmarDelete(cliente: Cliente) {
    Alert.alert(
      'Excluir Cliente',
      `Deseja excluir "${cliente.nome}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir', style: 'destructive',
          onPress: async () => {
            try {
              await clientesService.deletar(cliente.id!);
              Alert.alert('Sucesso', 'Cliente excluído!');
              listar();
            } catch {
              Alert.alert('Erro', 'Não foi possível excluir.');
            }
          },
        },
      ]
    );
  }

  function abrirEditar(cliente: Cliente) {
    setEditando(cliente);
    setForm({
      nome: cliente.nome, telefone: cliente.telefone,
      cpfCnpj: cliente.cpfCnpj ?? '', email: cliente.email ?? '',
      rua: cliente.rua ?? '', numero: cliente.numero ?? '',
      bairro: cliente.bairro ?? '', cep: cliente.cep ?? '',
      observacoes: cliente.observacoes ?? '',
    });
    setModalVisivel(true);
  }

  function abrirNovo() {
    setEditando(null);
    setForm(VAZIO);
    setModalVisivel(true);
  }

  // ── RENDER ────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar style="light" />

      <TouchableOpacity style={styles.botaoNovo} onPress={abrirNovo}>
        <MaterialIcons name="add" size={20} color="#fff" />
        <Text style={styles.botaoNovoTexto}>Novo Cliente</Text>
      </TouchableOpacity>

      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#1565C0" />
          <Text style={styles.carregandoTexto}>Carregando...</Text>
        </View>
      ) : (
        <FlatList
          data={clientes}
          keyExtractor={item => item.id!.toString()}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={<Text style={styles.vazio}>Nenhum cliente encontrado.</Text>}
          ListHeaderComponent={
            <Text style={styles.contador}>{clientes.length} cliente(s)</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardIcone}>
                <MaterialIcons name="person" size={24} color="#1565C0" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardNome}>{item.nome}</Text>
                <Text style={styles.cardSub}>📞 {item.telefone}</Text>
                {item.email ? <Text style={styles.cardSub}>✉️ {item.email}</Text> : null}
                {item.cpfCnpj ? <Text style={styles.cardSub}>📄 {item.cpfCnpj}</Text> : null}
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
                {editando ? 'Editar Cliente' : 'Novo Cliente'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisivel(false)}>
                <MaterialIcons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {[
                { label: 'Nome *', key: 'nome', placeholder: 'Nome completo' },
                { label: 'Telefone *', key: 'telefone', placeholder: '(11) 99999-9999', keyboard: 'phone-pad' },
                { label: 'CPF/CNPJ', key: 'cpfCnpj', placeholder: '000.000.000-00' },
                { label: 'E-mail', key: 'email', placeholder: 'email@exemplo.com', keyboard: 'email-address' },
                { label: 'Rua', key: 'rua', placeholder: 'Rua das Flores' },
                { label: 'Número', key: 'numero', placeholder: '123' },
                { label: 'Bairro', key: 'bairro', placeholder: 'Centro' },
                { label: 'CEP', key: 'cep', placeholder: '00000-000' },
                { label: 'Observações', key: 'observacoes', placeholder: 'Observações...' },
              ].map(({ label, key, placeholder, keyboard }) => (
                <View key={key}>
                  <Text style={styles.inputLabel}>{label}</Text>
                  <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#aaa"
                    value={(form as any)[key]}
                    onChangeText={v => setForm(prev => ({ ...prev, [key]: v }))}
                    keyboardType={(keyboard as any) ?? 'default'}
                    autoCapitalize="none"
                  />
                </View>
              ))}
            </ScrollView>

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
  cardSub: { fontSize: 12, color: '#64748b', marginTop: 1 },
  acoes: { flexDirection: 'row', gap: 6 },
  btnEditar: { padding: 6, backgroundColor: '#e8f0fe', borderRadius: 8 },
  btnDeletar: { padding: 6, backgroundColor: '#fee2e2', borderRadius: 8 },
  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalBox: {
    backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20,
    padding: 20, maxHeight: '90%',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitulo: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 4, marginTop: 10 },
  input: {
    backgroundColor: '#f8fafc', borderWidth: 1, borderColor: '#e2e8f0',
    borderRadius: 8, padding: 12, fontSize: 14, color: '#1e293b',
  },
  botaoSalvar: {
    backgroundColor: '#1565C0', borderRadius: 10,
    paddingVertical: 14, alignItems: 'center', marginTop: 20,
  },
  botaoSalvarTexto: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
