import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';
import { API_CONFIG } from '../config/api.config';
import { orderService } from '../services/orderService';
import { productService } from '../services/productService';
import { customerService } from '../services/customerService';

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  onPress: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, color, onPress }) => (
  <TouchableOpacity style={[styles.card, { borderLeftColor: color }]} onPress={onPress}>
    <View style={styles.cardContent}>
      <View style={[styles.iconContainer, { backgroundColor: color }]}>
        <Icon name={icon} size={24} color="#fff" />
      </View>
      <View style={styles.cardText}>
        <Text style={styles.cardValue}>{value}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const DashboardScreen: React.FC = ({ navigation }: any) => {
  const { admin, logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  // Dashboard stats from API
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    todayRevenue: 0,
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Fetch real data from service classes
      const [ordersResponse, productsResponse, customersResponse] = await Promise.all([
        orderService.getAllOrders(0, 1000), // Get all orders to count pending ones
        productService.getAllProducts(0, 1), // Just need total count
        customerService.getAllCustomers(0, 1), // Just need total count
      ]);

      // Count pending orders from the orders response
      const pendingOrdersCount = ordersResponse.orders?.filter(order => order.status === 'PENDING').length || 0;

      setStats({
        totalOrders: ordersResponse.totalCount || 0,
        pendingOrders: pendingOrdersCount,
        totalProducts: productsResponse.totalCount || 0,
        totalCustomers: customersResponse.totalCount || 0,
        todayRevenue: 0, // TODO: Calculate from orders API with today's date filter
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      // Keep default values on error
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const handleLogout = async () => {
    await logout();
  };

  const navigateToProducts = () => {
    navigation.navigate('Products');
  };

  const navigateToOrders = () => {
    navigation.navigate('Orders');
  };

  const navigateToCustomers = () => {
    navigation.navigate('Customers');
  };

  const navigateToReports = () => {
    navigation.navigate('Reports');
  };

  const navigateToCategories = () => {
    navigation.navigate('Categories');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Icon name="admin-panel-settings" size={28} color="#0b8a0b" />
          <View style={styles.headerText}>
            <Text style={styles.welcomeText}>Welcome back</Text>
            <Text style={styles.adminName}>{admin?.name || 'Admin'}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Icon name="logout" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <DashboardCard
            title="Total Orders"
            value={stats.totalOrders}
            icon="shopping-cart"
            color="#4CAF50"
            onPress={navigateToOrders}
          />
          <DashboardCard
            title="Pending Orders"
            value={stats.pendingOrders}
            icon="schedule"
            color="#FF9800"
            onPress={navigateToOrders}
          />
          <DashboardCard
            title="Total Products"
            value={stats.totalProducts}
            icon="inventory"
            color="#2196F3"
            onPress={navigateToProducts}
          />
          <DashboardCard
            title="Total Customers"
            value={stats.totalCustomers}
            icon="people"
            color="#9C27B0"
            onPress={navigateToCustomers}
          />
          <DashboardCard
            title="Today's Revenue"
            value={`₹${stats.todayRevenue.toLocaleString()}`}
            icon="attach-money"
            color="#FF5722"
            onPress={navigateToReports}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton} onPress={navigateToProducts}>
              <Icon name="add-circle" size={32} color="#4CAF50" />
              <Text style={styles.actionText}>Add Product</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={navigateToCategories}>
              <Icon name="category" size={32} color="#2196F3" />
              <Text style={styles.actionText}>Manage Categories</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={navigateToOrders}>
              <Icon name="list-alt" size={32} color="#FF9800" />
              <Text style={styles.actionText}>View Orders</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={navigateToReports}>
              <Icon name="bar-chart" size={32} color="#9C27B0" />
              <Text style={styles.actionText}>View Reports</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <Icon name="shopping-cart" size={20} color="#4CAF50" />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>New order #1234 received</Text>
                <Text style={styles.activityTime}>2 minutes ago</Text>
              </View>
            </View>

            <View style={styles.activityItem}>
              <Icon name="person-add" size={20} color="#2196F3" />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>New customer registered</Text>
                <Text style={styles.activityTime}>15 minutes ago</Text>
              </View>
            </View>

            <View style={styles.activityItem}>
              <Icon name="inventory" size={20} color="#FF9800" />
              <View style={styles.activityContent}>
                <Text style={styles.activityText}>Product stock updated</Text>
                <Text style={styles.activityTime}>1 hour ago</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: 12,
  },
  welcomeText: {
    fontSize: 12,
    color: '#666',
  },
  adminName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  logoutButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  statsContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  cardTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  actionText: {
    fontSize: 12,
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  activityList: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  activityContent: {
    flex: 1,
    marginLeft: 12,
  },
  activityText: {
    fontSize: 14,
    color: '#333',
  },
  activityTime: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});

export default DashboardScreen;