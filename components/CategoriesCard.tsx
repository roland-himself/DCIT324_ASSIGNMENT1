import { StyleSheet, Text, View, Image} from 'react-native'
import React from 'react'

const CategoriesCard = ({title, taskCount, image}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{taskCount} Tasks</Text>
      <Image source={image} style={styles.image} resizeMode="contain" />
    </View>
  );
};

export default CategoriesCard

const styles = StyleSheet.create({
    card: {
        width: 160,
        height: 180,
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#ffffff',
        padding: 12,
        justifyContent: 'flex-start',
    },
    image: {
        width: '100%',
        height: 100,     
        borderRadius: 16,
        marginTop: 8,
      },
      title: {
        fontFamily: 'Lato',
        fontWeight: '700',
        fontSize: 16,
        color: '#000',
      },
      subtitle: {
        fontFamily: 'Lato',
        fontWeight: '500',
        fontSize: 12,
        color: '#000',
      },
})