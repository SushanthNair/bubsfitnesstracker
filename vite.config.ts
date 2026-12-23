import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // New deploys are picked up automatically on the next app open
      registerType: 'autoUpdate',
      manifest: {
        name: 'Workout & Nutrition Tracker',
        short_name: 'FitTrack',
        description: 'Log workouts, track progress, and track meals.',
        start_url: '/',
        display: 'standalone', // hides the browser UI so it feels like an app
        background_color: '#0f172a',
        theme_color: '#0f172a',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable', // lets Android crop the icon into its own shapes
          },
        ],
      },
    }),
  ],
})