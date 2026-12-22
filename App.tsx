import { Linking } from 'react-native';
import { Button, Card, Column, PlocksProvider, Text, Title } from '@plocks/ui';

export default function App() {
  return (
    <PlocksProvider>
      <Column grow={1} justify="center" align="center" p="lg" gap="lg">
        <Card variant="elevated" p="lg" maw={480} fullWidth>
          <Column gap="md">
            <Title order={1}>Hello, plocks</Title>
            <Text c="secondary">Edit App.tsx to start building. Your theme and provider are ready.</Text>
            <Button title="Read the docs" onPress={() => { void Linking.openURL('https://plocks.dev/getting-started'); }} />
          </Column>
        </Card>
      </Column>
    </PlocksProvider>
  );
}
