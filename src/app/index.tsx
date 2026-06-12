import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { Link } from 'expo-router';

// Tipado estricto para los estilos del componente
interface Styles {
  container: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
  profilesContainer: ViewStyle;
  profileCard: ViewStyle;
  imageContainer: ViewStyle;
  adminBorder: ViewStyle;
  employeeBorder: ViewStyle;
  image: ImageStyle;
  profileText: TextStyle;
}

export default function HomeScreen(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Control de Horarios</Text>
      <Text style={styles.subtitle}>Selecciona tu perfil para ingresar</Text>

      <View style={styles.profilesContainer}>
        {/* Perfil Administrador */}
        <Link href="/admin" asChild>
          <TouchableOpacity style={styles.profileCard} activeOpacity={0.7}>
            <View style={[styles.imageContainer, styles.adminBorder]}>
              <Image 
                source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSrexze1PLZiq_FsyqkZ2Kc7FdETHVnuoHyw&s' }} 
                style={styles.image}
              />
            </View>
            <Text style={styles.profileText}>Administrador</Text>
          </TouchableOpacity>
        </Link>

        {/* Perfil Empleado */}
        <Link href="/employee" asChild>
          <TouchableOpacity style={styles.profileCard} activeOpacity={0.7}>
            <View style={[styles.imageContainer, styles.employeeBorder]}>
              <Image 
                source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGWm7kgMH1PEsycRwkyqPcPB1b2NITpD8j2g&s' }} 
                style={styles.image}
              />
            </View>
            <Text style={styles.profileText}>Empleado</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 50,
  },
  profilesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: 500,
  },
  profileCard: {
    alignItems: 'center',
    marginHorizontal: 15,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    borderWidth: 4,
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 12,
  },
  adminBorder: {
    borderColor: '#4f46e5',
  },
  employeeBorder: {
    borderColor: '#10b981',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  profileText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});