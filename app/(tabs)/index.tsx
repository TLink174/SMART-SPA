import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, SafeAreaView, Dimensions, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const PRODUCT_WIDTH = (width - 48) / 2; // 2 columns with 16 padding on sides and 16 gap

const CATEGORIES = [
  { id: '1', title: 'Food & Drink', icon: 'fast-food-outline' },
  { id: '2', title: 'Shopping', icon: 'bag-handle-outline' },
  { id: '3', title: 'Report', icon: 'alert-circle-outline' },
  { id: '4', title: 'Hot voucher', icon: 'ticket-outline' },
  { id: '5', title: 'Watch more', icon: 'play-circle-outline' },
  { id: '6', title: 'Trace', icon: 'location-outline' },
];

const PRODUCTS = [
  { id: '1', name: 'Áo phông vải trơn', sales: 'Đã bán 300K', price: '300$' },
  { id: '2', name: 'Áo phông vải trơn', sales: 'Đã bán 300K', price: '300$' },
  { id: '3', name: 'Áo phông vải trơn', sales: 'Đã bán 300K', price: '300$' },
  { id: '4', name: 'Áo phông vải trơn', sales: 'Đã bán 300K', price: '300$' },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#000" style={styles.searchIcon} />
            <TextInput 
              placeholder="The most popular" 
              style={styles.searchInput}
              placeholderTextColor="#6C757D"
            />
            <Ionicons name="camera-outline" size={20} color="#000" style={styles.cameraIcon} />
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="cart-outline" size={26} color="#000" />
            <View style={styles.badge} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="chatbubble-ellipses-outline" size={26} color="#000" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsCard}>
          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="wallet-outline" size={24} color="#FFF" />
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>SMart Wallet</Text>
              <Text style={styles.actionSubtitle}>Manage your money</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.actionItem}>
            <Ionicons name="scan-outline" size={24} color="#FFF" />
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>SMart Coins</Text>
              <Text style={styles.actionSubtitle}>Manage your coins</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.actionItemAI}>
            <Ionicons name="sparkles-outline" size={24} color="#FFF" />
            <Text style={[styles.actionTitle, { marginLeft: 4 }]}>SMart AI</Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity key={cat.id} style={styles.categoryItem}>
                <View style={styles.categoryIconContainer}>
                  <Ionicons name={cat.icon as any} size={28} color="#000" />
                </View>
                <Text style={styles.categoryTitle}>{cat.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Banner */}
        <Image 
          source={require('@/assets/images/home-banner.png')} 
          style={styles.bannerImage} 
          resizeMode="cover"
        />

        {/* Product Grid */}
        <View style={styles.productsGrid}>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 8,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    height: 40,
    paddingHorizontal: 12,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  cameraIcon: {
    marginLeft: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: '#000',
  },
  iconButton: {
    marginLeft: 12,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
    borderWidth: 1,
    borderColor: '#f9f9f9',
  },
  quickActionsCard: {
    flexDirection: 'row',
    backgroundColor: '#2D62DF',
    borderRadius: 24,
    marginHorizontal: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionItemAI: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTextContainer: {
    marginLeft: 8,
  },
  actionTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionSubtitle: {
    color: '#E0E0E0',
    fontSize: 10,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 12,
  },
  categoriesContainer: {
    marginTop: 24,
  },
  categoriesScroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  categoryItem: {
    alignItems: 'center',
    width: 64,
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryTitle: {
    fontSize: 10,
    color: '#000',
    textAlign: 'center',
  },
  bannerImage: {
    width: width,
    height: (width * 196) / 392,
    marginTop: 24,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginTop: 24,
    justifyContent: 'space-between',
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
    marginBottom: 8,
  },
  productImage: {
    width: '100%',
    height: 140,
  },
  productInfo: {
    padding: 12,
    position: 'relative',
  },
  productName: {
    fontSize: 12,
    color: '#000',
    marginBottom: 8,
  },
  productBottom: {
    flexDirection: 'column',
    gap: 4,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#A9E5D9',
  },
  productSales: {
    fontSize: 10,
    color: '#6C757D',
  },
  cartButton: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
