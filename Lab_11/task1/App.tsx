import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ScrollView } from 'react-native';
import { ProfileCard } from './src/components/ProfileCard';
import { ContactSection } from './src/components/ContactSection';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ProfileCard
          name="Иван Иванов"
          role="React Native разработчик"
          bio="Люблю мобильные интерфейсы, аккуратную верстку на Flexbox и типизацию."
          avatar="https://via.placeholder.com/100"
        />
        <ContactSection />
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingVertical: 8,
  },
});
