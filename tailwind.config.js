/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cores do semáforo da água — sempre acompanhadas de texto e ícone,
        // nunca a única forma de comunicar risco (acessibilidade/daltonismo).
        agua: {
          verde: '#16a34a',
          'verde-claro': '#dcfce7',
          amarelo: '#ca8a04',
          'amarelo-claro': '#fef9c3',
          vermelho: '#dc2626',
          'vermelho-claro': '#fee2e2',
        },
        // Paleta da marca, derivada do logo "gota": gradiente do azul claro do
        // topo da gota até o azul-marinho da base / do wordmark.
        marca: {
          DEFAULT: '#2079b0', // azul primário (botões, links) — bom com texto branco
          escuro: '#0f4c81', // azul-marinho (wordmark / base da gota)
          claro: '#e4f1fa', // azul muito claro (fundos suaves)
          topo: '#5cb6e6', // azul claro do topo da gota (gradiente)
        },
      },
      fontFamily: {
        sans: ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        // Wordmark "gota" e títulos da marca, espelhando a serifa do logo.
        marca: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
