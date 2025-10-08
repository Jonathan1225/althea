// Archivo: src/components/CodeInput.tsx
import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { NativeSyntheticEvent, StyleSheet, TextInput, TextInputKeyPressEventData, View } from 'react-native';

interface CodeInputProps {
  codeLength?: number;
  onCodeFilled: (code: string) => void;
}

export interface CodeInputRef {
  clear: () => void;
}

const CodeInput = forwardRef<CodeInputRef, CodeInputProps>(({ codeLength = 6, onCodeFilled }, ref) => {
  const [code, setCode] = useState(Array(codeLength).fill(''));
  const inputs = useRef<(TextInput | null)[]>([]);

  useImperativeHandle(ref, () => ({
    clear: () => {
      setCode(Array(codeLength).fill(''));
      inputs.current[0]?.focus();
    },
  }));

  const handleInputChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text.trim();
    setCode(newCode);

    if (text && index < codeLength - 1) {
      inputs.current[index + 1]?.focus();
    }
    
    const fullCode = newCode.join('');
    if (fullCode.length === codeLength) {
      onCodeFilled(fullCode);
      inputs.current[index]?.blur();
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {Array(codeLength).fill(0).map((_, index) => (
        <TextInput
          key={index}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={(text) => handleInputChange(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          value={code[index]}
          // --- LA CORRECCIÓN ESTÁ AQUÍ ---
          // Usamos llaves {} para que la función no devuelva un valor.
          ref={(el) => {
            inputs.current[index] = el;
          }}
          textAlign="center"
          autoFocus={index === 0}
        />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-around' },
  input: { width: 45, height: 60, borderWidth: 1, borderColor: '#ccc', backgroundColor: 'white', borderRadius: 8, fontSize: 24, fontWeight: 'bold', color: '#333' },
});

export default CodeInput;