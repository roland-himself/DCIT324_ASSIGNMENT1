import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const SearchBar = () => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <View style={styles.container}>
        <View style={styles.searchSection}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          
          <TextInput
            style={styles.input}
            placeholder="Search"
            placeholderTextColor="black"
            value={searchQuery}
            onChangeText={(text) => setSearchQuery(text)}
            clearButtonMode="while-editing"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      </View> 
    );
};

const styles = StyleSheet.create({
    container: {
      padding: 10,
    },
    searchSection: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FBF9F7',
      borderRadius: 10,
      paddingHorizontal: 10,
      height: 44,
    },
    searchIcon: {
      marginRight: 8,
    },
    input: {
      flex: 1,
      height: '100%',
      color: '#000',
      fontSize: 16,
    },
  });
  
  export default SearchBar;