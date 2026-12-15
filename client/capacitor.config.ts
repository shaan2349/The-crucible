import type { CapacitorConfig } from '@capacitor/cli'

/**
 * The iPhone and Android apps. They carry their own copy of the site (built
 * with `npm run build:native`), so notes and flashcards work offline; AI
 * features call the live server. See APP_STORE.md.
 */
const config: CapacitorConfig = {
  appId: 'uk.thecrucible.app',
  appName: 'The Crucible',
  webDir: 'dist',
  backgroundColor: '#0B0D11',
  ios: {
    contentInset: 'never',
    backgroundColor: '#0B0D11',
  },
  android: {
    backgroundColor: '#0B0D11',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      launchAutoHide: false,
      backgroundColor: '#0B0D11',
      showSpinner: false,
    },
  },
}

export default config
