import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const THREE_STACK = /node_modules\/(three|three-stdlib|three-mesh-bvh|@react-three|troika-[\w-]+|meshline|camera-controls|maath)\//;
const EAGER_VENDOR = /node_modules\/(lucide-react|react-icons|@fontsource)\//;

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Group heavy, slow-changing third-party libraries into their own
        // named vendor chunks instead of one big app bundle:
        // - app code (which changes often) stays cacheable independently of
        //   these, so a content change doesn't force users to re-download
        //   React/GSAP/Lenis/pdfjs-dist on every deploy.
        // - pdfjs-dist in particular is only ever pulled in by the lazily
        //   loaded Certifications/PdfReader chunks, so grouping it here also
        //   guarantees it's never duplicated across those two entry points.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('pdfjs-dist')) return 'pdfjs';
          // three.js and everything built on it is only reached through the
          // lazily loaded hero scene (src/components/three/HeroScene.jsx).
          // It gets its own chunk so it never rides along in a chunk the home
          // page loads up front.
          if (THREE_STACK.test(id)) return 'three';
          if (id.includes('gsap')) return 'gsap';
          if (id.includes('lenis')) return 'lenis';
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'react-vendor';
          // Only the UI libraries the eager app code uses go into the shared
          // vendor chunk. Anything else (for example small helpers used only by
          // the 3D scene) is left to automatic code-splitting, so it follows
          // whichever lazy chunk actually needs it.
          if (EAGER_VENDOR.test(id)) return 'vendor';
          return undefined;
        },
      },
    },
  },
})
