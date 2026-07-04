/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // <-- ESTA ES LA LÍNEA MÁGICA QUE ARREGLA EL 404
  images: {
    unoptimized: true, // <-- ESTA ES LA LÍNEA MÁGICA QUE ARREGLA EL 404
  },
  // Si tenías variables de entorno aquí (env: {...}), déjalas como estaban, 
  // solo asegúrate de agregar el bloque "images" de arriba.
}


export default nextConfig; // Si el tuyo decía "module.exports = nextConfig;" abajo, usa ese en su lugar.