import { Stack } from "expo-router";
import React from "react";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "../src/store";
import { PatientProvider } from "@/src/contexts/pacientecontexs";

export default function RootLayout() {
  return (
    <ReduxProvider store={store}>
      <PatientProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="register" />
          <Stack.Screen name="register-patient" />
          <Stack.Screen name="register-doctor" />
          <Stack.Screen name="verify-code" />
          <Stack.Screen name="complete-profile-patient" />
          <Stack.Screen name="complete-profile-doctor" />
          <Stack.Screen name="Dashboard" />
        </Stack>
      </PatientProvider>
    </ReduxProvider>
  );
}
