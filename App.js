import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, StyleSheet, View, TextInput } from 'react-native';
import Boat from './components/Boat';

const AllBoats = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Fancy Header without Gradient */}
      <View style={styles.headerWrapper}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>🚤 GetABoat</Text>
        </View>
        <View style={styles.headerBottom}>
          <Text style={styles.headerSubtitle}>Find Your Dream Boat Today</Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="🔍 Search boats..."
          placeholderTextColor="#777"
        />
      </View>

      {/* Boat List */}
      <View style={styles.boatList}>
        <Boat
          name="SEA RAY 500 SUNDANCER"
          description="Contoured lines and dramatic styling reveal a refined and powerful presence that will take your breath away."
          icon_name="sailboat"
          poster={require("./img/sea_ray.jpg")}
        />
        <Boat
          name="Four Winns Horizon 180"
          description="A sporty look and refined details truly set the Horizon 180 above all others."
          icon_name="sailboat"
          poster={require("./img/four_winns.jpg")}
        />
        <Boat
          name="Flipper 640 ST"
          description="A modern take on the classic, traditional hardtop and perfect for a family picnic."
          icon_name="sailboat"
          poster={require("./img/flipper.jpg")}
        />
        <Boat
          name="Princess V48"
          description="Choose between an open design with a full-length cockpit and sunroof, or an enclosed deck saloon model with climate-controlled interior."
          icon_name="sailboat"
          poster={require("./img/princess.jpg")}
        />
        <Boat
          name="Bayliner 175 Bowrider"
          description="Its outboard power gives you increased cockpit space and quiet, fuel-efficient performance."
          icon_name="sailboat"
          poster={require("./img/bayliner.jpg")}
        />
        <Boat
          name="Fairline Targa 47"
          description="Stretch out on the large sun bed aft while friends lounge in the generously appointed cockpit."
          icon_name="sailboat"
          poster={require("./img/fairline.jpg")}
        />
      </View>

      <StatusBar style="light" />
    </ScrollView>
  );
};

export default AllBoats;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eaf6f8',
  },
  headerWrapper: {
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 8,
  },
  headerTop: {
    backgroundColor: '#0077B6',
    paddingVertical: 40,
    alignItems: 'center',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  headerBottom: {
    backgroundColor: '#00B4D8',
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#f0f0f0',
    fontWeight: '500',
  },
  searchContainer: {
    alignItems: 'center',
    marginTop: -20, // overlaps slightly on header curve
    marginBottom: 20,
  },
  searchBar: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    fontSize: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 4,
  },
  boatList: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
    paddingBottom: 30,
  },
});
