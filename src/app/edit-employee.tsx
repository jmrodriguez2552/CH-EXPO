import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import CustomInput from './components/CustomInput';
import { db } from './sqlite-loader';

export default function EditEmployeeScreen(): React.JSX.Element {
  const router = useRouter();
  // Leemos el ID del empleado que pasamos por la navegación
  const { id } = useLocalSearchParams<{ id: string }>();

  // Datos informativos (fijos)
  const [nif, setNif] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  
  // Datos editables
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  useEffect(() => {
    if (!id) return;

    if (Platform.OS === 'web') {
      // Simulación en ambiente web
      setNif('12345678A');
      setFullName('Juan Pérez (Modo Desarrollo Web)');
      setEmail('juan@mail.com');
      return;
    }

    try {
      if (db) {
        const emp = db.getFirstSync<any>("SELECT nif, name, surname, email, password FROM empleados WHERE id = ?", [id]);
        if (emp) {
          setNif(emp.nif);
          setFullName(`${emp.name} ${emp.surname}`);
          setEmail(emp.email);
          setPassword(emp.password);
        }
      }
    } catch {
      Alert.alert('Error', 'No se pudieron recuperar los datos del empleado.');
    }
  }, [id]);

  const handleUpdate = () => {
    if (!email || !password) {
      if (Platform.OS === 'web') alert('Por favor, rellena el email y la contraseña.');
      else Alert.alert('Campos vacíos', 'Por favor, rellena el email y la contraseña.');
      return;
    }

    if (Platform.OS === 'web') {
      alert('[WEB SIMULADOR] Empleado actualizado con éxito.');
      router.back();
      return;
    }

    try {
      if (db && id) {
        db.runSync(
          "UPDATE empleados SET email = ?, password = ? WHERE id = ?",
          [email, password, id]
        );
        Alert.alert('Éxito', 'Datos del empleado actualizados correctamente.', [
          { text: 'OK', onPress: () => router.back() }
        ]);
      }
    } catch {
      Alert.alert('Error', 'No se pudieron actualizar los datos.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Editar Empleado</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
        {/* Información estática bloqueada */}
        <Text style={styles.label}>Empleado</Text>
        <View style={styles.disabledBox}><Text style={styles.disabledText}>{fullName}</Text></View>

        <Text style={styles.label}>NIF / NIE</Text>
        <View style={styles.disabledBox}><Text style={styles.disabledText}>{nif}</Text></View>

        {/* Campos editables */}
        <Text style={styles.label}>Modificar Correo Electrónico</Text>
        <CustomInput placeholder="Correo Electrónico" value={email} onChangeText={setEmail} />

        <Text style={styles.label}>Modificar Contraseña de Acceso</Text>
        <CustomInput placeholder="Nueva contraseña" value={password} onChangeText={setPassword} secureTextEntry />

        {/* Botón Actualizar */}
        <TouchableOpacity style={styles.submitButton} onPress={handleUpdate} activeOpacity={0.8}>
          <MaterialIcons name="check" size={20} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.submitButtonText}>Actualizar Registro</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fa', paddingHorizontal: 20, paddingTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, width: '100%' },
  backButton: { padding: 8, borderRadius: 20, backgroundColor: '#fff', elevation: 2, marginRight: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a' },
  form: { paddingBottom: 40, maxWidth: 500, width: '100%', alignSelf: 'center' },
  label: { fontSize: 13, fontWeight: '600', color: '#4a5568', marginBottom: 6, paddingLeft: 4 },
  disabledBox: { width: '100%', height: 50, backgroundColor: '#edf2f7', borderRadius: 8, paddingHorizontal: 16, justifyContent: 'center', borderWidth: 1, borderColor: '#cbd5e0', marginBottom: 16 },
  disabledText: { color: '#718096', fontSize: 15, fontWeight: '500' },
  submitButton: { flexDirection: 'row', width: '100%', height: 50, backgroundColor: '#4f46e5', borderRadius: 8, justifyContent: 'center', alignItems: 'center', elevation: 2, marginTop: 12 },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
