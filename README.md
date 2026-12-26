# Finba Pulse

Finba Pulse is the Android and iOS companion to Finba.se. This initial version includes themed placeholders for Pulse, Atividade, Assistente and Perfil. It does not access financial data.

## Development

The app uses Expo SDK 58, React Native 0.88, TypeScript and Expo Router.

Run `npm ci` to restore dependencies, then `npm run android` or `npm run ios` (macOS) to start development.

## Checks

```sh
npx @expo/agent-cli typecheck
npx @expo/agent-cli lint
```
