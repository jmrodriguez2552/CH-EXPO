import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// Definimos las propiedades (Props) estrictas que aceptará nuestro botón
interface RoundButtonProps {
  iconName: keyof typeof MaterialIcons.glyphMap; // Valida que el nombre del icono exista
  title: string;
  onPress: () => void;
  color?: string; // Opcional: por si quieres cambiar el color corporativo después
}

export default function RoundButton({ iconName, title, onPress, color = '#4f46e5' }: RoundButtonProps): React.JSX.Element {
  return (
    <TouchableOpacity style={styles.buttonCard} activeOpacity={0.7} onPress={onPress}>
      <View style={[styles.iconContainer, { borderColor: color }]}>
        <MaterialIcons name={iconName} size={32} color={color} />
      </View>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonCard: {
    alignItems: 'center',
    width: 120,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 10,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    lineHeight: 18,
  },
});
