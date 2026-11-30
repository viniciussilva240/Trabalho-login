import { Stack } from 'expo-router';

export default function CrudApiLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1565C0' },
        headerTitleStyle: { color: '#fff', fontWeight: 'bold' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'API Izaeltec' }} />
      <Stack.Screen name="clientes" options={{ title: 'Clientes' }} />
      <Stack.Screen name="tecnicos" options={{ title: 'Técnicos' }} />
    </Stack>
  );
}
