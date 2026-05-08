import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MOVIES = [
  { id: '1', title: 'Resident Evil - Racoon City', date: 'November 2021', image: 'https://via.placeholder.com/150' },
  { id: '2', title: 'Spider-Man: No Way Home', date: 'December 2021', image: 'https://via.placeholder.com/150' },
  { id: '3', title: 'The Matrix Resurrections', date: 'December 2021', image: 'https://via.placeholder.com/150' },
];

const CINEMAS = [
  { id: '1', name: 'Lotte Cinema', distance: '12.2 Kilometers', status: 'Closed 11:30 PM', rating: '4.8' },
  { id: '2', name: 'CGV Cinema', distance: '12.2 Kilometers', status: 'Closed 11:30 PM', rating: '4.8' },
];

export default function MarketScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>SMart Cinema</Text>
          <View style={styles.avatarPlaceholder} />
        </View>

        <Text style={styles.greeting}>Hi, Romina, Good Morning {'<3'}</Text>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#BDC0C8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search your favorite movie"
            placeholderTextColor="#BDC0C8"
          />
        </View>

        {/* Coming Soon */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Coming Soon</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.moviesScroll}>
            {MOVIES.map((movie) => (
              <TouchableOpacity key={movie.id} style={styles.movieCard}>
                <View style={styles.movieImagePlaceholder} />
                <View style={styles.movieInfo}>
                  <Text style={styles.movieTitle} numberOfLines={1}>{movie.title}</Text>
                  <Text style={styles.movieDate}>{movie.date}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Cinema Near You */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Cinema Near You</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cinemasContainer}>
            {CINEMAS.map((cinema) => (
              <TouchableOpacity key={cinema.id} style={styles.cinemaCard}>
                <View style={styles.cinemaImagePlaceholder} />
                <View style={styles.cinemaInfo}>
                  <View style={styles.cinemaTitleRow}>
                    <Text style={styles.cinemaName}>{cinema.name}</Text>
                    <View style={styles.ratingContainer}>
                      <Ionicons name="star" size={12} color="#FFD700" />
                      <Text style={styles.ratingText}>{cinema.rating}</Text>
                    </View>
                  </View>
                  <View style={styles.locationRow}>
                    <Ionicons name="location-outline" size={12} color="#000" />
                    <Text style={styles.cinemaDistance}>{cinema.distance}</Text>
                  </View>
                  <Text style={styles.cinemaStatus}>{cinema.status}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab}>
          <Text style={styles.fabText}>Go to explore movie</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 100, // Space for FAB
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4171E2',
  },
  avatarPlaceholder: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F2F2F2',
  },
  greeting: {
    fontSize: 20,
    fontStyle: 'italic',
    color: '#000',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 16,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    fontStyle: 'italic',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '300',
    color: '#000',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '300',
  },
  moviesScroll: {
    paddingLeft: 16,
    gap: 16,
    paddingRight: 16,
  },
  movieCard: {
    width: 260,
    backgroundColor: '#FAFAFA',
    borderRadius: 24,
    overflow: 'hidden',
  },
  movieImagePlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: '#E0E0E0',
  },
  movieInfo: {
    padding: 16,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: '300',
    color: '#000',
    marginBottom: 4,
  },
  movieDate: {
    fontSize: 14,
    fontWeight: '500',
    color: '#BFB5B5',
  },
  cinemasContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  cinemaCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cinemaImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
  },
  cinemaInfo: {
    flex: 1,
    marginLeft: 16,
  },
  cinemaTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cinemaName: {
    fontSize: 16,
    fontWeight: '300',
    color: '#000',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '300',
    color: '#000',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 4,
  },
  cinemaDistance: {
    fontSize: 12,
    fontWeight: '300',
    color: '#666',
  },
  cinemaStatus: {
    fontSize: 12,
    fontWeight: '300',
    color: '#666',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
  },
  fab: {
    backgroundColor: '#4171E2',
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4171E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
});