import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, Dimensions, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const PRODUCT_WIDTH = (width - 64) / 2;

const UTILITIES = [
  { id: '1', title: 'SMart Bike', icon: 'bicycle-outline' },
  { id: '2', title: 'SMart Car', icon: 'car-outline' },
  { id: '3', title: 'Bus ticket', icon: 'bus-outline' },
  { id: '4', title: 'Airplane ticket', icon: 'airplane-outline' },
  { id: '5', title: 'Train ticket', icon: 'train-outline' },
  { id: '6', title: 'Cinema ticket', icon: 'film-outline' },
  { id: '7', title: 'Restaurant', icon: 'restaurant-outline' },
  { id: '8', title: 'SMart Market', icon: 'storefront-outline' },
];

const ORDER_UTILITIES = [
  { id: '1', title: 'Confirmation', icon: 'card-outline' },
  { id: '2', title: 'Pickup', icon: 'download-outline' },
  { id: '3', title: 'Delivering', icon: 'boat-outline' },
  { id: '4', title: 'Support', icon: 'chatbubbles-outline' },
];

const HELP_ITEMS = [
  { id: '1', title: 'Help Center', icon: 'help-circle-outline' },
  { id: '2', title: 'Customer care', icon: 'headset-outline' },
  { id: '3', title: 'SMart Blog', icon: 'document-text-outline' },
];

const PRODUCTS = [
  { id: '1', name: 'Áo phông vải trơn', sales: 'Đã bán 300K', price: '300$' },
  { id: '2', name: 'Áo phông vải trơn', sales: 'Đã bán 300K', price: '300$' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Header Background */}
        <View style={styles.headerBackground}>
          <View style={styles.headerTop}>
            <View style={styles.userInfo}>
              <View style={styles.avatarPlaceholder} />
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications-outline" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Floating Top Card */}
        <View style={styles.floatingCard}>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="wallet-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>SMart Wallet</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="time-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>History</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="bar-chart-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>Statistics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="star-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>Evaluate</Text>
          </TouchableOpacity>
        </View>

        {/* Utilities Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Utilities</Text>
            <TouchableOpacity>
              <Text style={styles.seeMore}>See more</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.gridContainer}>
            {UTILITIES.map(item => (
              <TouchableOpacity key={item.id} style={styles.gridItem}>
                <View style={styles.gridIconContainer}>
                  <Ionicons name={item.icon as any} size={24} color="#FFF" />
                </View>
                <Text style={styles.gridText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Financial Services Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Financial services</Text>
          <View style={styles.financialCards}>
            <TouchableOpacity style={styles.financeCard}>
              <View style={styles.financeIcon}>
                <Ionicons name="cash-outline" size={16} color="#FFF" />
              </View>
              <View style={styles.financeInfo}>
                <Text style={styles.financeTitle}>Borrow money</Text>
                <Text style={styles.financeDesc}>100.000$ will come to your wallet</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.financeCard}>
              <View style={styles.financeIcon}>
                <Ionicons name="cash-outline" size={16} color="#FFF" />
              </View>
              <View style={styles.financeInfo}>
                <Text style={styles.financeTitle}>Borrow money</Text>
                <Text style={styles.financeDesc}>100.000$ will come to your wallet</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* My order utilities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My order utilities</Text>
          <View style={styles.gridContainer}>
            {ORDER_UTILITIES.map(item => (
              <TouchableOpacity key={item.id} style={styles.gridItem}>
                <View style={styles.gridIconContainer}>
                  <Ionicons name={item.icon as any} size={24} color="#FFF" />
                </View>
                <Text style={styles.gridText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recommendation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommendation</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productsScroll}>
            {PRODUCTS.map((prod, idx) => (
              <View key={idx} style={styles.productCard}>
                <Image 
                  source={require('@/assets/images/product.png')} 
                  style={styles.productImage} 
                  resizeMode="cover"
                />
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>{prod.name}</Text>
                  <View style={styles.productBottom}>
                    <Text style={styles.productPrice}>{prod.price}</Text>
                    <Text style={styles.productSales}>{prod.sales}</Text>
                  </View>
                  <TouchableOpacity style={styles.cartButton}>
                    <Ionicons name="cart-outline" size={16} color="#000" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Help */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help</Text>
          <View style={styles.helpContainer}>
            {HELP_ITEMS.map(item => (
              <TouchableOpacity key={item.id} style={styles.helpItem}>
                <View style={styles.gridIconContainer}>
                  <Ionicons name={item.icon as any} size={24} color="#FFF" />
                </View>
                <Text style={styles.gridText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 100,
  },
  headerBackground: {
    backgroundColor: '#2D62DF',
    height: 180,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E0E0E0',
  },
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  floatingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 24,
    marginTop: -40,
    paddingVertical: 16,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  floatingItem: {
    alignItems: 'center',
    width: 70,
  },
  floatingIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#2D62DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  floatingText: {
    fontSize: 10,
    color: '#000',
    textAlign: 'center',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 16,
  },
  seeMore: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6F93E9',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  gridItem: {
    alignItems: 'center',
    width: '20%',
    marginBottom: 16,
  },
  gridIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#2D62DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  gridText: {
    fontSize: 10,
    color: '#000',
    textAlign: 'center',
  },
  financialCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  financeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#A9E5D9', // Or whatever color matches
    borderRadius: 8,
    padding: 8,
    width: '48%',
  },
  financeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  financeInfo: {
    flex: 1,
    marginLeft: 8,
  },
  financeTitle: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: '500',
  },
  financeDesc: {
    fontSize: 6,
    color: '#F00000',
    marginTop: 2,
  },
  productsScroll: {
    gap: 16,
    paddingRight: 24, // for horizontal scroll padding
  },
  productCard: {
    width: PRODUCT_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 120,
  },
  productInfo: {
    padding: 12,
    position: 'relative',
  },
  productName: {
    fontSize: 10,
    color: '#000',
    marginBottom: 8,
  },
  productBottom: {
    flexDirection: 'column',
    gap: 4,
  },
  productPrice: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#A9E5D9',
  },
  productSales: {
    fontSize: 8,
    color: '#6C757D',
  },
  cartButton: {
    position: 'absolute',
    right: 8,
    top: 8, // Cart button placement adjusted to match the design roughly
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpContainer: {
    flexDirection: 'row',
    gap: 24,
  },
  helpItem: {
    alignItems: 'center',
  },
});