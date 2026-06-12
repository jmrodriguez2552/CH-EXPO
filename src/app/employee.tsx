import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function EmpleadoScreen(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Panel de Empleados</Text>
      <Link href="/" style={styles.back}>Volver al Inicio</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ecfdf5' },
  text: { fontSize: 22, fontWeight: 'bold', color: '#10b981' },
  back: { marginTop: 20, color: '#666', textDecorationLine: 'underline' }
});