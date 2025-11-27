import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { openDatabase, createTableUsuario, insertUsuario, getUsuarios, deleteUsuario } from './banco/ConfigBanco';
import { useEffect, useState } from 'react';

export default function App() {
  const [db, setDb] = useState<any>(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [usuarios, setUsuarios] = useState<any[]>([]);

  // Inicializa banco ao abrir o app
  async function initializeDatabase() {
    const database = await openDatabase();
    setDb(database);

    if (database) {
      await createTableUsuario(database);
      carregarUsuarios(database);
    }
  }

  // Carrega todos usuários do banco
  async function carregarUsuarios(database: any) {
    const rows: any = await getUsuarios(database);
    setUsuarios(rows || []);
  }

  // Inserir novo usuário
  async function adicionarUsuario() {
    if (!nome || !email) return;

    await insertUsuario(db, nome, email);
    setNome('');
    setEmail('');

    carregarUsuarios(db);
  }

  // Remover usuário
  async function removerUsuario(id: number) {
    await deleteUsuario(db, id);
    carregarUsuarios(db);
  }

  useEffect(() => {
    initializeDatabase();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Usuários</Text>

      {/* INPUTS */}
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
      />

      {/* BOTÃO ADICIONAR */}
      <TouchableOpacity style={styles.button} onPress={adicionarUsuario}>
        <Text style={styles.buttonText}>Adicionar Usuário</Text>
      </TouchableOpacity>

      {/* LISTA DE USUÁRIOS */}
      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.ID_US.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>{item.NOME_US}</Text>
            <Text style={styles.cardText}>{item.EMAIL_US}</Text>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removerUsuario(item.ID_US)}
            >
              <Text style={styles.deleteText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#f5f6fa'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2f3640'
  },
  input: {
    borderWidth: 1,
    borderColor: '#dcdde1',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16
  },
  button: {
    backgroundColor: '#44bd32',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  },
  card: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3
  },
  cardText: {
    fontSize: 16,
    color: '#2f3640'
  },
  deleteButton: {
    marginTop: 10,
    backgroundColor: '#e84118',
    padding: 10,
    borderRadius: 8
  },
  deleteText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});
