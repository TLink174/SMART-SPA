import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, Dimensions, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const TRANSACTIONS = [
  { id: '1', title: 'Cash in', subtitle: 'From MB Bank', date: '20 April 2026', amount: '+$30.00', positive: true },
  { id: '2', title: 'Cash in', subtitle: 'From MB Bank', date: '20 April 2026', amount: '+$30.00', positive: true },
  { id: '3', title: 'Cash in', subtitle: 'From MB Bank', date: '20 April 2026', amount: '+$30.00', positive: true },
  { id: '4', title: 'Cash in', subtitle: 'From MB Bank', date: '20 April 2026', amount: '+$30.00', positive: true },
];

const RECOMMENDATIONS = [
  { id: '1', title: 'Lorem ipsum dolor sit amet consectetur', price: '$16.00', oldPrice: '$20.00', discount: '-20%' },
  { id: '2', title: 'Lorem ipsum dolor sit amet consectetur', price: '$16.00', oldPrice: '$20.00', discount: '-20%' },
  { id: '3', title: 'Lorem ipsum dolor sit amet consectetur', price: '$16.00', oldPrice: '$20.00', discount: '-20%' },
];

export default function PortfolioScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Header Background */}
        <View style={styles.headerBackground}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="notifications-outline" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.userInfo}>
            <View style={styles.avatarPlaceholder} />
            <View style={styles.userTextContainer}>
              <Text style={styles.greeting}>Hello, Romina!!</Text>
            </View>
          </View>

          <View style={styles.balanceContainer}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>$2605.22</Text>
          </View>

          <TouchableOpacity style={styles.aiButton}>
            <Ionicons name="sparkles-outline" size={16} color="#FFF" />
            <Text style={styles.aiButtonText}>Safe your money with AI ?</Text>
          </TouchableOpacity>
        </View>

        {/* Floating Top Card */}
        <View style={styles.floatingCard}>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="paper-plane-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="cash-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>Request</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="bar-chart-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>Statistics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.floatingItem}>
            <View style={styles.floatingIcon}>
              <Ionicons name="time-outline" size={24} color="#FFF" />
            </View>
            <Text style={styles.floatingText}>History</Text>
          </TouchableOpacity>
        </View>

        {/* AI Recommendations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="sparkles" size={20} color="#4271E2" />
            <Text style={styles.aiSectionTitle}>AI Recommend for you</Text>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recommendationScroll}>
            {RECOMMENDATIONS.map((item, idx) => (
              <View key={idx} style={styles.recCard}>
                <View style={styles.recImagePlaceholder}>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{item.discount}</Text>
                  </View>
                </View>
                <View style={styles.recInfo}>
                  <Text style={styles.recTitle} numberOfLines={2}>{item.title}</Text>
                  <View style={styles.recPriceContainer}>
                    <Text style={styles.recPrice}>{item.price}</Text>
                    <Text style={styles.recOldPrice}>{item.oldPrice}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Last Transaction */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Last Transaction</Text>
          <View style={styles.transactionsContainer}>
            {TRANSACTIONS.map((tx, idx) => (
              <View key={idx} style={styles.transactionCard}>
                <View style={styles.txIconContainer}>
                  <Ionicons name="card-outline" size={20} color="#FFF" />
                </View>
                <View style={styles.txInfo}>
                  <Text style={styles.txTitle}>{tx.title}</Text>
                  <Text style={styles.txSubtitle}>{tx.subtitle}</Text>
                  <Text style={styles.txDate}>{tx.date}</Text>
                </View>
                <Text style={[styles.txAmount, tx.positive ? styles.txAmountPositive : styles.txAmountNegative]}>
                  {tx.amount}
                </Text>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>

      {/* Floating Scan Button */}
      <View style={styles.scanButtonContainer}>
        <TouchableOpacity style={styles.scanButtonOuter}>
          <View style={styles.scanButtonInner}>
            <Ionicons name="qr-code-outline" size={24} color="#FFF" />
          </View>
          <Text style={styles.scanText}>SCAN NOW</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 150, // Space for floating scan button
  },
  headerBackground: {
    backgroundColor: '#2D62DF',
    height: 280,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    alignItems: 'center',
    marginTop: 16,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E0E0E0',
    borderWidth: 2,
    borderColor: '#4654F2',
  },
  userTextContainer: {
    marginTop: 12,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
  },
  balanceContainer: {
    marginTop: 24,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#FFF',
    opacity: 0.9,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 4,
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  aiButtonText: {
    color: '#FFF',
    fontSize: 14,
    marginLeft: 6,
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
    alignItems: 'center',
    marginBottom: 16,
  },
  aiSectionTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#4271E2',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 16,
  },
  recommendationScroll: {
    gap: 16,
    paddingRight: 24,
  },
  recCard: {
    width: 165,
    backgroundColor: '#FFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
  },
  recImagePlaceholder: {
    width: '100%',
    height: 180,
    backgroundColor: '#F0F0F0',
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    position: 'relative',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  recInfo: {
    padding: 12,
  },
  recTitle: {
    fontSize: 12,
    color: '#000',
    marginBottom: 8,
  },
  recPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  recPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#202020',
  },
  recOldPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2D62DF',
    textDecorationLine: 'line-through',
  },
  transactionsContainer: {
    gap: 12,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  txIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FB8F8F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  txInfo: {
    flex: 1,
    marginLeft: 12,
  },
  txTitle: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '500',
  },
  txSubtitle: {
    color: '#000000',
    fontSize: 12,
    opacity: 0.7,
  },
  txDate: {
    color: '#000000',
    fontSize: 10,
    opacity: 0.5,
    marginTop: 4,
  },
  txAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  txAmountPositive: {
    color: '#00FF62',
  },
  txAmountNegative: {
    color: '#FF4444',
  },
  scanButtonContainer: {
    position: 'absolute',
    bottom: 24, // Place it just above tab bar normally
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  scanButtonOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#F3F3F3',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  scanButtonInner: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#2D62DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  scanText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
});