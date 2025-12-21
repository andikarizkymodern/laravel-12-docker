import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';



export default defineConfig({
    server: {
        host: '0.0.0.0', // Mendengarkan semua interface di dalam container
        hmr: {
            host: 'localhost', // Browser mengontak localhost untuk sinyal reload
        },
        watch: {
            usePolling: true, // Memaksa Docker mendeteksi perubahan file di Windows/Mac
        },
    },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        tailwindcss(),
    ],
    // ... konfigurasi lainnya
});
