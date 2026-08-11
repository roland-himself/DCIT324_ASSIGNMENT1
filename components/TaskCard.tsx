import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

const TaskCard = ({ title }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    height: 80,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Lato',
    fontWeight: '600',
    fontSize: 15,
    color: '#000',
  },
});

export default TaskCard;