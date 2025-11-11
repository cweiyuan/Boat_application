import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Boat = ({ name, description, icon_name, poster }) => {
  return (
    <View style={styles.card}>
      <Image source={poster} style={styles.image} />

      {/* Tag (optional visual accent) */}
      <View style={styles.tagContainer}>
        <Text style={styles.tagText}>For Sale</Text>
      </View>

      <View style={styles.info}>
        {/* Title Row */}
        <View style={styles.titleRow}>
          <Ionicons name={icon_name} size={22} color="#0077B6" />
          <Text style={styles.name}>{name}</Text>
        </View>

        {/* Description */}
        <Text style={styles.desc}>
          {description}
        </Text>
      </View>
    </View>
  );
};

export default Boat;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    width: '90%',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: 180,
  },
  tagContainer: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#0077B6',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  tagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  info: {
    padding: 15,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#023047',
    marginLeft: 8,
  },
  desc: {
    fontSize: 14.5,
    color: '#4a4a4a',
    lineHeight: 20,
    fontStyle: 'italic',
    marginTop: 4,
  },
});
