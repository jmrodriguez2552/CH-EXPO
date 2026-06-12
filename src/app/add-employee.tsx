import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, Platform, ViewStyle, TextStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import CustomInput from './components/CustomInput';
import { db } from './sqlite-loader';

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  backButton: ViewStyle;
  title: TextStyle;
  form: ViewStyle;
  label: TextStyle;
  genderContainer: ViewStyle;
  genderButton: ViewStyle;
  genderButtonActive: ViewStyle;
  genderText: TextStyle;
  genderTextActive: TextStyle;
  submitButton: ViewStyle;
  submitButtonText: TextStyle;
}

export default function AddEmployeeScreen(): React.JSX.Element {
  const router = useRouter();

  // Estados del formulario
  const [nif, setNif] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [surname, setSurname] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [gender, setGender] = useState<'Hombre' | 'Mujer'>('Hombre');
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleSave = () => {
    // Validación básica de campos obligatorios
    if (!nif || !name || !surname || !email || !username || !password) {
      if (Platform.OS === 'web') {
        alert('Por favor, rellena todos los campos.');
      } else {
        Alert.alert('Campos incompletos', 'Por favor, rellena todos los campos.');
      }
      return;
    }

    // Lógica para ambiente WEB (Simulación)
    if (Platform.OS === 'web') {
      alert(`[WEB SIMULADOR] Empleado guardado con éxito:\nNIF: ${nif}\nNombre: ${name} ${surname}\nGénero: ${gender}`);
      router.back();
      return;
    }

    // Lógica para dispositivo MÓVIL (SQLite persistente)
    try {
      if (db) {
        // Aseguramos primero que la tabla empleados exista en el dispositivo
        db.execSync(`
          CREATE TABLE IF NOT EXISTS empleados (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nif TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            surname TEXT NOT NULL,
            email TEXT NOT NULL,
            gender TEXT NOT NULL,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
          );
        `);

        // Insertamos el nuevo registro
        db.runSync(
          `INSERT INTO empleados (nif, name, surname, email, gender, username, password) 
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [nif, name, surname, email, gender, username, password]
        );

        Alert.alert('Éxito', 'Empleado registrado correctamente.', [
          { text: 'OK', onPress: () => router.back() }
        ]);
      }
    } catch (error: any) {
      if (error?.message?.includes('UNIQUE')) {
        Alert.alert('Error', 'El NIF o el Nombre de usuario ya se encuentran registrados.');
      } else {
        Alert.alert('Error', 'No se pudo guardar el empleado en la base de datos interna.');
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()} activeOpacity={0.7}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Añadir Empleado</Text>
      </View>

      {/* Formulario con ScrollView para evitar que el teclado tape los inputs en el móvil */}
      <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
        <CustomInput placeholder="NIF / NIE" value={nif} onChangeText={setNif} />
        <CustomInput placeholder="Nombre" value={name} onChangeText={setName} />
        <CustomInput placeholder="Apellidos" value={surname} onChangeText={setSurname} />
        <CustomInput placeholder="Correo Electrónico" value={email} onChangeText={setEmail} />
        
        {/* Selector de Género Estilo Checkbox/Tabs */}
        <Text style={styles.label}>Género</Text>
        <View style={styles.genderContainer}>
          <TouchableOpacity 
            style={[styles.genderButton, gender === 'Hombre' && styles.genderButtonActive]} 
            onPress={() => setGender('Hombre')}
            activeOpacity={0.8}
          >
            <MaterialIcons 
              name={gender === 'Hombre' ? "radio-button-checked" : "radio-button-unchecked"} 
              size={20} 
              color={gender === 'Hombre' ? "#4f46e5" : "#666"} 
            />
            <Text style={[styles.genderText, gender === 'Hombre' && styles.genderTextActive]}>Hombre</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.genderButton, gender === 'Mujer' && styles.genderButtonActive]} 
            onPress={() => setGender('Mujer')}
            activeOpacity={0.8}
          >
            <MaterialIcons 
              name={gender === 'Mujer' ? "radio-button-checked" : "radio-button-unchecked"} 
              size={20} 
              color={gender === 'Mujer' ? "#4f46e5" : "#666"} 
            />
            <Text style={[styles.genderText, gender === 'Mujer' && styles.genderTextActive]}>Mujer</Text>
          </TouchableOpacity>
        </View>

        <CustomInput placeholder="Nombre de usuario" value={username} onChangeText={setUsername} />
        <CustomInput placeholder="Contraseña de acceso" value={password} onChangeText={setPassword} secureTextEntry />

        {/* Botón Guardar */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSave} activeOpacity={0.8}>
          <MaterialIcons name="save" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.submitButtonText}>Guardar Cambios</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create<Styles>({
  container: { flex: 1, backgroundColor: '#f5f7fa', paddingHorizontal: 20, paddingTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, width: '100%' },
  backButton: { padding: 8, borderRadius: 20, backgroundColor: '#fff', elevation: 2, marginRight: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a' },
  form: { paddingBottom: 40, maxWidth: 500, width: '100%', alignSelf: 'center' },
  label: { fontSize: 14, fontWeight: '600', color: '#4a5568', marginBottom: 8, paddingLeft: 4 },
  genderContainer: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  genderButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 50, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0' },
  genderButtonActive: { borderColor: '#4f46e5', backgroundColor: '#f0f0ff' },
  genderText: { fontSize: 15, color: '#4a5568', fontWeight: '500' },
  genderTextActive: { color: '#4f46e5', fontWeight: '600' },
  submitButton: { flexDirection: 'row', width: '100%', height: 50, backgroundColor: '#10b981', borderRadius: 8, justifyContent: 'center', alignItems: 'center', elevation: 2, marginTop: 12 },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
