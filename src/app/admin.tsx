import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import { Link, useRouter } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

// Importamos nuestros componentes reutilizables locales
import RoundButton from "./components/RoundButton";
import CustomInput from "./components/CustomInput";

interface SQLiteDatabaseSync {
  execSync(sql: string): void;
  runSync(sql: string, ...params: any[]): void;
  getFirstSync<T>(sql: string, ...params: any[]): T | null;
}

let db: SQLiteDatabaseSync | null = null;
const webAdminPasswordMemory = "admin1234";

export default function AdminScreen(): React.JSX.Element {
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    if (Platform.OS !== "web") {
      try {
        const SQLite = require("expo-sqlite");
        db = SQLite.openDatabaseSync(
          "control_horarios.db",
        ) as SQLiteDatabaseSync;
        db.execSync(`
          CREATE TABLE IF NOT EXISTS configuracion (
            id INTEGER PRIMARY KEY NOT NULL, clave TEXT NOT NULL, valor TEXT NOT NULL
          );
        `);
        const registro = db.getFirstSync<{ valor: string }>(
          "SELECT valor FROM configuracion WHERE clave = 'admin_password'",
        );
        if (!registro) {
          db.runSync(
            "INSERT INTO configuracion (clave, valor) VALUES ('admin_password', 'admin1234')",
          );
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleLogin = () => {
    if (Platform.OS === "web") {
      if (passwordInput === webAdminPasswordMemory)
        return setIsAuthorized(true);
      return alert("Contraseña incorrecta.");
    }
    try {
      if (db) {
        const registro = db.getFirstSync<{ valor: string }>(
          "SELECT valor FROM configuracion WHERE clave = 'admin_password'",
        );
        if (registro && passwordInput === registro.valor) setIsAuthorized(true);
        else Alert.alert("Error", "Contraseña incorrecta.");
      }
    } catch {
      Alert.alert("Error", "Fallo en la base de datos.");
    }
  };

  if (!isAuthorized) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Link href="/" asChild>
            <TouchableOpacity style={styles.backButton}>
              <MaterialIcons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
          </Link>
          <Text style={styles.title}>Acceso Admin</Text>
        </View>
        <View style={styles.authContainer}>
          <MaterialIcons
            name="lock"
            size={64}
            color="#4f46e5"
            style={{ marginBottom: 16 }}
          />
          <Text style={styles.authTitle}>Área Restringida</Text>
          <Text style={styles.authSubtitle}>
            Introduce la contraseña de administrador.
          </Text>

          {/* USO DEL INPUT REUTILIZABLE */}
          <CustomInput
            placeholder="Contraseña"
            value={passwordInput}
            onChangeText={setPasswordInput}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.submitButtonText}>Ingresar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
        </Link>
        <Text style={styles.title}>Panel Administrador</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* USO DE LOS BOTONES REUTILIZABLES */}
        <RoundButton
          iconName="person-add"
          title={`Añadir\nempleado`}
          onPress={() => router.push('/add-employee')}
        />
        <RoundButton
          iconName="people"
          title={`Consultar\nempleados`}
          onPress={() => router.push('/view-employees')}
        />
        <RoundButton
          iconName="assignment"
          title={`Consultar\nregistros`}
          onPress={() => console.log("Registros")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
    width: "100%",
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    elevation: 2,
    marginRight: 16,
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#1a1a1a" },
  authContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 80,
    maxWidth: 400,
    width: "100%",
    alignSelf: "center",
  },
  authTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  authSubtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  submitButton: {
    width: "100%",
    height: 50,
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },
  submitButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  menuContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
    maxWidth: 500,
    alignSelf: "center",
    paddingBottom: 60,
  },
});
