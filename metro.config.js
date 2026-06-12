const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// 1. Añadimos 'wasm' a las extensiones de código fuente que Metro sabe procesar
config.resolver.sourceExts.push('wasm');

// 2. Añadimos 'wasm' a los archivos de activos (assetExts) por si acaso
config.resolver.assetExts.push('wasm');

module.exports = config;
