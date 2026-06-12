import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert, Platform, ViewStyle, TextStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { db } from './sqlite-loader';

interface Employee {
  id: number;
  nif: string;
  name: string;
  surname: string;
  email: string;
  gender: string;
}

interface Styles {
  container: ViewStyle;
  header: ViewStyle;
  backButton: ViewStyle;
  title: TextStyle;
  list: ViewStyle;
  card: ViewStyle;
  infoContainer: ViewStyle;
  empName: TextStyle;
  empDetails: TextStyle;
  actionsContainer: ViewStyle;
  actionButton: ViewStyle;
  emptyText: TextStyle;
}

// Datos de simulación exclusivos para desarrollo en Navegador Web
const mockEmployees: Employee[] = [
  { id: 1, nif: '12345678A', name: 'Juan', surname: 'Pérez', email: 'juan@mail.com', gender: 'Hombre' },
  { id: 2, nif: '87654321B', name: 'María', surname: 'Gómez', email: 'maria@mail.com', gender: 'Mujer' },
];

export default function ViewEmployeesScreen(): React.JSX.Element {
  const router = useRouter();
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Función para cargar los empleados desde SQLite o simulador
  const loadEmployees = () => {
    if (Platform.OS === 'web') {
      setEmployees(mockEmployees);
      return;
    }

    try {
      if (db) {
        // Aseguramos que la tabla exista por si acaso
        db.execSync(`
          CREATE TABLE IF NOT EXISTS empleados (
            id INTEGER PRIMARY KEY AUTOINCREMENT, nif TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
            surname TEXT NOT NULL, email TEXT NOT NULL, gender TEXT NOT NULL, username TEXT UNIQUE NOT NULL, password TEXT NOT NULL
          );
        `);
        const rows = db.getFirstSync<any[]>("SELECT id, nif, name, surname, email, gender FROM empleados") || [];
        // Expo SQLite devuelve las filas directamente como un arreglo en sus versiones modernas
        setEmployees(Array.isArray(rows) ? rows : []);
      }
    } catch {
      Alert.alert('Error', 'No se pudieron cargar los empleados.');
    }
  };

  // Recargar los datos cada vez que la pantalla vuelva a estar activa
  useEffect(() => {
    loadEmployees();
  }, []);

  // Función para eliminar un empleado de la BD
  const deleteEmployee = (id: number, name: string) => {
    if (Platform.OS === 'web') {
      alert(`[WEB SIMULADOR] Empleado ${name} eliminado.`);
      setEmployees(employees.filter(emp => emp.id !== id));
      return;
    }

    try {
      if (db) {
        db.runSync("DELETE FROM empleados WHERE id = ?", [id]);
        Alert.alert('Eliminado', 'El empleado ha sido dado de baja correctamente.');
        loadEmployees();
      }
    } catch {
      Alert.alert('Error', 'No se pudo eliminar al empleado.');
    }
  };

  // Confirmación previa antes de borrar
  const confirmDelete = (id: number, name: string, surname: string) => {
    const fullName = `${name} ${surname}`;
    
    if (Platform.OS === 'web') {
      const p = confirm(`¿Estás seguro de que quieres dar de baja a ${fullName}?`);
      if (p) deleteEmployee(id, fullName);
      return;
    }

    Alert.alert(
      'Confirmar Baja',
      `¿Estás seguro de que quieres dar de baja a ${fullName}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Dar de Baja', style: 'destructive', onPress: () => deleteEmployee(id, fullName) }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Consultar Empleados</Text>
      </View>

      {/* Listado */}
      <FlatList
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay empleados registrados todavía.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.infoContainer}>
              <Text style={styles.empName}>{item.name} {item.surname}</Text>
              <Text style={styles.empDetails}>NIF: {item.nif}  •  {item.gender}</Text>
              <Text style={styles.empDetails}>{item.email}</Text>
            </View>

            {/* Acciones */}
            <View style={styles.actionsContainer}>
              {/* Botón Editar (Envia el ID por parámetro en la URL) */}
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: '#f0f4ff' }]} 
                onPress={() => router.push({ pathname: '/edit-employee', params: { id: item.id } })}
              >
                <MaterialIcons name="edit" size={22} color="#4f46e5" />
              </TouchableOpacity>

              {/* Botón Borrar */}
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: '#fef2f2' }]} 
                onPress={() => confirmDelete(item.id, item.name, item.surname)}
              >
                <MaterialIcons name="delete" size={22} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create<Styles>({
  container: { flex: 1, backgroundColor: '#f5f7fa', paddingHorizontal: 20, paddingTop: 40 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, width: '100%' },
  backButton: { padding: 8, borderRadius: 20, backgroundColor: '#fff', elevation: 2, marginRight: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1a1a1a' },
  list: { paddingBottom: 20, maxWidth: 600, width: '100%', alignSelf: 'center' },
  card: { flexDirection: 'row', backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#e2e8f0', elevation: 1 },
  infoContainer: { flex: 1, paddingRight: 8 },
  empName: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 4 },
  empDetails: { fontSize: 13, color: '#666', marginBottom: 2 },
  actionsContainer: { flexDirection: 'row', gap: 8 },
  actionButton: { width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center' },
  emptyText: { textAlign: 'center', color: '#666', marginTop: 40, fontSize: 16 }
});
