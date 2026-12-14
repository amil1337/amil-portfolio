import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, process.cwd()).VITE_SITE_URL
  const sharingUrl = siteUrl ? new URL(siteUrl) : undefined
  if (sharingUrl && !['https:', 'http:'].includes(sharingUrl.protocol)) {
    throw new Error('VITE_SITE_URL must be an HTTP or HTTPS URL.')
  }
  const siteOrigin = sharingUrl?.origin ?? ''

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-social-image',
        transformIndexHtml: (html) => html.replaceAll('__SOCIAL_IMAGE_ORIGIN__', siteOrigin),
      },
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 3102,
      strictPort: false,
    },
    preview: {
      port: 3102,
      strictPort: false,
    },
  }
})
