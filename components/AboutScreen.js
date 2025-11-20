// components/AboutScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Entypo } from '@expo/vector-icons';

const PROFILE_PIC = require('../assets/profile_converted.png');

export default function AboutScreen() {
  return (
    <LinearGradient
      colors={['#1e3c72', '#2a5298']} // Darker blue gradient
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Section */}
        <View style={styles.profileCard}>
          <Image source={PROFILE_PIC} style={styles.profileImage} />
          <Text style={styles.name}>Coleen Kieth Gonzales</Text>
          <Text style={styles.bio}>
            A motivated and hardworking student with a strong commitment to academic excellence and personal development. Known for being disciplined, responsible, and passionate about learning.{'\n\n'}
            Continuously pushes beyond comfort zones, balancing studies, projects, and extracurricular activities with determination and a positive attitude.
          
          </Text>
        </View>

        {/* Info Sections */}
        <View style={styles.infoContainer}>
          <View style={styles.infoSection}>
            <MaterialIcons name="person-outline" size={26} color="#fff" style={styles.icon} />
            <Text style={styles.infoText}>Submitted by: Coleen Kieth Gonzales</Text>
          </View>

          <View style={styles.infoSection}>
            <MaterialIcons name="person" size={26} color="#fff" style={styles.icon} />
            <Text style={styles.infoText}>Submitted To: Jay Ian F. Camelotes</Text>
          </View>

          <View style={styles.infoSection}>
            <Entypo name="location-pin" size={26} color="#fff" style={styles.icon} />
            <Text style={styles.infoText}>Address: San Jose, Talibon, Bohol</Text>
          </View>

          <View style={styles.infoSection}>
            <MaterialIcons name="school" size={26} color="#fff" style={styles.icon} />
            <Text style={styles.infoText}>Course: BSIT-3</Text>
          </View>

          <View style={styles.infoSection}>
            <MaterialIcons name="book" size={26} color="#fff" style={styles.icon} />
            <Text style={styles.infoText}>Subject: IT ELECT1</Text>
          </View>

          <View style={styles.infoSection}>
            <MaterialIcons name="star-outline" size={26} color="#fff" style={styles.icon} />
            <Text style={styles.infoText}>
              Features:{'\n'}
              • Gradient UI design{'\n'}
              • User authentication{'\n'}
              • Password reset{'\n'}
              • Social media feed{'\n'}
              • Create posts with photos{'\n'}
              • Likes & comments{'\n'}
              • Private messaging{'\n'}
              • Profile customization{'\n'}
              • SQLite database{'\n'}
              • Image picker{'\n'}
              • Bottom navigation{'\n'}
              • Persistent data storage
            </Text>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 25,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#fff',
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  bio: {
    fontSize: 16,
    color: '#d0e7ff',
    lineHeight: 24,
    textAlign: 'center',
  },
  infoContainer: {
    gap: 18,
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.3)', // Darker semi-transparent cards
    padding: 18,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  icon: {
    marginRight: 14,
    marginTop: 2,
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
    flexShrink: 1,
  },
});
