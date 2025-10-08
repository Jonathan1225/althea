// Archivo: env.d.ts
// Este archivo le enseña a TypeScript sobre nuestras variables de entorno.

declare namespace NodeJS {
  interface ProcessEnv {
    // Aquí defines tus variables de entorno con sus tipos.
    // El nombre debe coincidir exactamente con el del archivo .env
    EXPO_PUBLIC_API_URL: string;
  }
}
