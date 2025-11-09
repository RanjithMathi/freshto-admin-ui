import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { customerService } from '../services/customerService';
import { CustomerDto } from '../types/api.types';

const CustomersScreen: React.FC = ({ navigation }: any) => {
  const [customers, setCustomers] = useState<CustomerDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async (pageNum: number = 0, isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
        setPage(0);
        setHasMore(true);
      }

      const response = await customerService.getAllCustomers(pageNum, 20);

      if (isRefresh) {
        setCustomers(response.customers);
      } else {
        setCustomers(prev => [...prev, ...response.customers]);
      }

      setHasMore(response.customers.length === 20);
      setPage(pageNum);
    } catch (error) {
      console.error('Error loading customers:', error);
      Alert.alert('Error', 'Failed to load customers');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    loadCustomers(0, true);
  };

  const loadMore = () => {
    if (hasMore && !loading) {
      loadCustomers(page + 1);
    }
  };

  const handleCustomerPress = (customer: CustomerDto) => {
    // TODO: Navigate to customer details screen
    Alert.alert(
      'Customer Details',
      `${customer.name}\n${customer.email}\n${customer.phone}\n\nTotal Orders: ${customer.totalOrders}\nTotal Spent: ₹${customer.totalSpent}`,
    );
  };

  const handleToggleStatus = (customer: CustomerDto) => {
    const newStatus = !customer.isActive;
    Alert.alert(
      'Update Customer Status',
      `Change ${customer.name}'s status to ${newStatus ? 'Active' : 'Inactive'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: () => updateCustomerStatus(customer.id, newStatus),
        },
      ]
    );
  };

  const updateCustomerStatus = async (customerId: string, isActive: boolean) => {
    try {
      await customerService.updateCustomer(customerId, { isActive });
      loadCustomers(0, true); // Refresh the list
      Alert.alert('Success', 'Customer status updated successfully');
    } catch (error) {
      console.error('Error updating customer status:', error);
      Alert.alert('Error', 'Failed to update customer status');
    }
  };

  const renderCustomer = ({ item }: { item: CustomerDto }) => (
    <TouchableOpacity style={styles.customerCard} onPress={() => handleCustomerPress(item)}>
      <View style={styles.customerContent}>
        <View style={styles.customerInfo}>
          <View style={styles.customerHeader}>
            <Text style={styles.customerName}>{item.name}</Text>
            <View style={[
              styles.statusBadge,
              { backgroundColor: item.isActive ? '#4CAF50' : '#F44336' }
            ]}>
              <Text style={styles.statusText}>
                {item.isActive ? 'Active' : 'Inactive'}
              </Text>
            </View>
          </View>

          <Text style={styles.customerEmail}>{item.email}</Text>
          <Text style={styles.customerPhone}>{item.phone}</Text>

          <View style={styles.customerStats}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Orders</Text>
              <Text style={styles.statValue}>{item.totalOrders}</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Total Spent</Text>
              <Text style={styles.statValue}>₹{item.totalSpent}</Text>
            </View>
            {item.lastOrderDate && (
              <View style={styles.stat}>
                <Text style={styles.statLabel}>Last Order</Text>
                <Text style={styles.statValue}>
                  {new Date(item.lastOrderDate).toLocaleDateString()}
                </Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.customerActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleToggleStatus(item)}
          >
            <Icon
              name={item.isActive ? 'block' : 'check-circle'}
              size={20}
              color={item.isActive ? '#F44336' : '#4CAF50'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loading || refreshing) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#0b8a0b" />
        <Text style={styles.footerText}>Loading more customers...</Text>
      </View>
    );
  };

  if (loading && customers.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#0b8a0b" />
          <Text style={styles.loadingText}>Loading customers...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Customers</Text>
      </View>

      <FlatList
        data={customers}
        renderItem={renderCustomer}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.1}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Icon name="people" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No customers found</Text>
            <Text style={styles.emptySubtext}>Customer data will appear here</Text>
          </View>
        }
        contentContainerStyle={customers.length === 0 ? styles.emptyContainer : undefined}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  customerCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  customerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  customerInfo: {
    flex: 1,
  },
  customerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  customerEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  customerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  customerActions: {
    paddingLeft: 16,
  },
  actionButton: {
    padding: 8,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
  },
  footerText: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
  empty: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});

export default CustomersScreen;