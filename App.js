import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Image, ScrollView, ImageBackground} from 'react-native';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import SearchBar from './components/SearchBar';
import SvgFilter from './components/Filter';
import CategoriesCard from './components/CategoriesCard';
import TaskCard from './components/TaskCard';

export default function App() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <View style={styles.header}>
        <View>
        <Text style={styles.title}>Hello , Devs</Text>
        <Text style={styles.subtitle}>14 tasks today</Text>
        </View>
        <Image
          source={require('./assets/avatar.png')}
          style={styles.avatar}
        />
      </View>
      <View style={styles.search}>
        <View style={styles.searchBar}><SearchBar/></View>
        <SvgFilter/>
      </View>
      <Text style={styles.categoriesTitle}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={styles.categoriesRow}>
        <CategoriesCard title="Exercise" taskCount={12} image={require('./assets/exercise.png')}/>
        <CategoriesCard title="Study" taskCount={12} image={require('./assets/desk.png')}/>
        <CategoriesCard title="Work" taskCount={5} image={require('./assets/exercise.png')}/>
        <CategoriesCard title="Development" taskCount={7} image={require('./assets/exercise.png')}/>
        <CategoriesCard title="Notion" taskCount={17} image={require('./assets/desk.png')}/>
        <CategoriesCard title="Fixes" taskCount={8} image={require('./assets/exercise.png')}/>
        <CategoriesCard title="Patches" taskCount={9} image={require('./assets/desk.png')}/>
      </ScrollView>
      <Text style={styles.categoriesTitle}>Ongoing Task</Text>
      <View style={styles.taskList}>
        <TaskCard title="Mobile App Development" />
        <TaskCard title="Web Development" />
        <TaskCard title="Push Ups" />
        <TaskCard title="Complete Assignment" />
        <TaskCard title="Assignment 2" />
        <TaskCard title="Patch 1" />
        <TaskCard title="Bug Fixes" />
        <TaskCard title="Notion Template" />
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  categoriesRow: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryScroll: {
    height: 200,
    flexGrow: 0,
  },
  categoriesTitle: {
    fontSize: 20,
    fontFamily: 'Lato',
    fontWeight: '700',
  },
  container: {
    flex: 1,
    backgroundColor: '#F7EDE4',
    padding: 20,
  },
  header: {
    paddingTop: 52,
    flexDirection : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text:{
    fontFamily: "Lato",
    fontWeight : 700,
  },
  title: {
    fontFamily : "Lato",
    fontWeight : 700,
    fontSize : 32,
  },
  search:{
    flexDirection: 'row',
    paddingTop: 24,
    alignItems: 'center',
    gap: 8,
  },
  searchBar: {
    flex: 1,
  },
  subtitle: {
    fontFamily : "Lato",
    fontWeight : 500,
    fontSize : 12,
  },
  taskList: {
    paddingBottom: 20,
  },
});
