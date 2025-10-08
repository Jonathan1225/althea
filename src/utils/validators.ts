// Archivo: src/utils/validators.ts

/**
 * Valida el formato de una CURP mexicana usando una expresión regular.
 * Formato esperado: 4 letras, 6 números, H/M, 5 letras, 2 caracteres (letra o número).
 * @param curp - El string de la CURP a validar.
 * @returns `true` si el formato es válido, `false` en caso contrario.
 */
export const isValidCURP = (curp: string): boolean => {
  // Expresión regular para validar el formato de la CURP
  // ^               - Inicio del string
  // [A-Z]{4}        - 4 letras mayúsculas
  // [0-9]{6}        - 6 números (fecha de nacimiento AAMMDD)
  // [HM]            - H (hombre) o M (mujer)
  // [A-Z]{5}        - 5 letras mayúsculas
  // [A-Z0-9]{2}     - 2 caracteres que pueden ser letra o número
  // $               - Fin del string
  const curpRegex = /^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[A-Z0-9]{2}$/;
  return curpRegex.test(curp.toUpperCase());
};

/**
 * Valida la fortaleza de una contraseña.
 * Requisitos:
 * - Al menos 8 caracteres.
 * - Al menos una letra minúscula.
 * - Al menos una letra mayúscula.
 * - Al menos un número.
 * - Al menos un carácter especial (@$!%*?&).
 * @param password - El string de la contraseña a validar.
 * @returns `true` si la contraseña es segura, `false` en caso contrario.
 */
export const isSecurePassword = (password: string): boolean => {
  // Expresión regular para validar la seguridad de la contraseña
  // (?=.*[a-z])     - Debe contener al menos una minúscula
  // (?=.*[A-Z])     - Debe contener al menos una mayúscula
  // (?=.*\d)        - Debe contener al menos un número
  // (?=.*[@$!%*?&]) - Debe contener al menos un carácter especial
  // [A-Za-z\d@$!%*?&]{8,} - Longitud mínima de 8, usando los caracteres permitidos
  const securePasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return securePasswordRegex.test(password);
};