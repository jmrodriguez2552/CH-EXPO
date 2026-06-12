import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('control_horarios.db');
