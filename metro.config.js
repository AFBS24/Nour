const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Redirect firebase/auth to its browser bundle to avoid RN AsyncStorage requirement
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Force firebase auth to use browser version
  if (moduleName === '@firebase/auth') {
    return {
      filePath: path.resolve(__dirname, 'node_modules/@firebase/auth/dist/esm2017/index.js'),
      type: 'sourceFile',
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
