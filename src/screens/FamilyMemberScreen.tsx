import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FamilyMemberScreen = () => (
  <View style={styles.container}>
    <Text>Family Member Screen</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default FamilyMemberScreen;