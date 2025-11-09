import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { reportsService } from '../services/reportsService';
import {
  SalesReportResponse,
  RevenueReportResponse,
  CustomerAnalyticsResponse,
  ProductPerformanceResponse
} from '../types/api.types';

const ReportsScreen: React.FC = () => {
  const [salesReport, setSalesReport] = useState<SalesReportResponse | null>(null);
  const [revenueReport, setRevenueReport] = useState<RevenueReportResponse | null>(null);
  const [customerAnalytics, setCustomerAnalytics] = useState<CustomerAnalyticsResponse | null>(null);
  const [productPerformance, setProductPerformance] = useState<ProductPerformanceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async (isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      }

      const now = new Date();
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

      const startDate = thirtyDaysAgo.toISOString();
      const endDate = now.toISOString();

      // Load all reports in parallel
      const [sales, revenue, customers, products] = await Promise.all([
        reportsService.getSalesReport(startDate, endDate),
        reportsService.getRevenueReport(startDate, endDate),
        reportsService.getCustomerAnalytics(),
        reportsService.getProductPerformance(startDate, endDate),
      ]);

      setSalesReport(sales);
      setRevenueReport(revenue);
      setCustomerAnalytics(customers);
      setProductPerformance(products);
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    loadReports(true);
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#0b8a0b" />
          <Text style={styles.loadingText}>Loading reports...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reports</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Sales Report */}
        {salesReport && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sales Report (Last 30 Days)</Text>
            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <Icon name="shopping-cart" size={24} color="#4CAF50" />
                <Text style={styles.metricValue}>{salesReport.totalSales}</Text>
                <Text style={styles.metricLabel}>Total Sales</Text>
              </View>
              <View style={styles.metricCard}>
                <Icon name="attach-money" size={24} color="#2196F3" />
                <Text style={styles.metricValue}>{formatCurrency(salesReport.totalRevenue)}</Text>
                <Text style={styles.metricLabel}>Total Revenue</Text>
              </View>
              <View style={styles.metricCard}>
                <Icon name="receipt" size={24} color="#FF9800" />
                <Text style={styles.metricValue}>{salesReport.orderCount}</Text>
                <Text style={styles.metricLabel}>Orders</Text>
              </View>
            </View>
          </View>
        )}

        {/* Revenue Report */}
        {revenueReport && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Revenue Analytics</Text>
            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <Icon name="trending-up" size={24} color="#4CAF50" />
                <Text style={styles.metricValue}>{formatCurrency(revenueReport.totalRevenue)}</Text>
                <Text style={styles.metricLabel}>Total Revenue</Text>
              </View>
              <View style={styles.metricCard}>
                <Icon name="calculate" size={24} color="#9C27B0" />
                <Text style={styles.metricValue}>{formatCurrency(revenueReport.averageOrderValue)}</Text>
                <Text style={styles.metricLabel}>Avg Order Value</Text>
              </View>
            </View>
          </View>
        )}

        {/* Customer Analytics */}
        {customerAnalytics && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Customer Analytics</Text>
            <View style={styles.metricsGrid}>
              <View style={styles.metricCard}>
                <Icon name="people" size={24} color="#2196F3" />
                <Text style={styles.metricValue}>{customerAnalytics.totalCustomers}</Text>
                <Text style={styles.metricLabel}>Total Customers</Text>
              </View>
              <View style={styles.metricCard}>
                <Icon name="person" size={24} color="#4CAF50" />
                <Text style={styles.metricValue}>{customerAnalytics.activeCustomers}</Text>
                <Text style={styles.metricLabel}>Active Customers</Text>
              </View>
              <View style={styles.metricCard}>
                <Icon name="person-add" size={24} color="#FF9800" />
                <Text style={styles.metricValue}>{customerAnalytics.newCustomersThisMonth}</Text>
                <Text style={styles.metricLabel}>New This Month</Text>
              </View>
              <View style={styles.metricCard}>
                <Icon name="refresh" size={24} color="#9C27B0" />
                <Text style={styles.metricValue}>{formatPercentage(customerAnalytics.customerRetentionRate)}</Text>
                <Text style={styles.metricLabel}>Retention Rate</Text>
              </View>
            </View>
          </View>
        )}

        {/* Product Performance */}
        {productPerformance && productPerformance.topProducts && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Performing Products</Text>
            {productPerformance.topProducts.slice(0, 5).map((product, index) => (
              <View key={product.productId} style={styles.productItem}>
                <View style={styles.productRank}>
                  <Text style={styles.rankText}>#{index + 1}</Text>
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.productName}</Text>
                  <View style={styles.productStats}>
                    <Text style={styles.productStat}>Sold: {product.quantitySold}</Text>
                    <Text style={styles.productStat}>Revenue: {formatCurrency(product.revenue)}</Text>
                    <Text style={styles.productStat}>Orders: {product.orderCount}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Empty State */}
        {!salesReport && !revenueReport && !customerAnalytics && !productPerformance && (
          <View style={styles.empty}>
            <Icon name="bar-chart" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No reports available</Text>
            <Text style={styles.emptySubtext}>Reports will appear here once data is available</Text>
          </View>
        )}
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
  scrollView: {
    flex: 1,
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
  section: {
    backgroundColor: '#fff',
    margin: 16,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    width: '48%',
    marginBottom: 12,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  productRank: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0b8a0b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productStat: {
    fontSize: 12,
    color: '#666',
    flex: 1,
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
});

export default ReportsScreen;