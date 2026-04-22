import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, Alert } from 'react-native';
import auth from '@react-native-firebase/auth';
import { Colors } from '../theme/Colors';
import CommonButton from '../components/CommonButton';
import CommonContainer from '../components/CommonContainer';
import { userService } from '../api/userService';
import CommonLoading from '../components/CommonLoading';
import useUserStore from './../store/useUserStore';
import { walletService } from '../api/walletService';
import { formatTransactionDate } from '../utils/general';

const HomeScreen = ({ navigation }) => {
    const { userData, setUserData, transactions, setTransactions, clearUser } = useUserStore();
    const user = auth().currentUser;

    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await userService.getUserProfile(user?.uid);
            setUserData(...response);

            const transResponse = await walletService.getTransactions(user?.uid);
            setTransactions(transResponse);
        } catch (error) {
            console.log("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSignOut = async () => {
        Alert.alert("Confirm Sign Out", "Are you sure you want to sign out?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Sign Out", style: "destructive", onPress: async () => {
                    await auth().signOut();
                    clearUser();
                }
            }
        ]);
    };

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        fetchData().then(() => setRefreshing(false));
    }, []);

    const renderItem = ({ item }) => (
        <View style={styles.transactionItem}>
            <View style={{ flex: 1 }}>
                <Text style={styles.transactionTitle}>{item.title}</Text>
                <Text style={styles.transactionDate}>{formatTransactionDate(item.date)}</Text>
            </View>
            <Text style={[
                styles.transactionAmount,
                { color: item.type === 'credit' ? Colors.green : Colors.red, }
            ]}>
                {item.type === 'credit' ? `+₹${item.amount}` : `-₹${Math.abs(item.amount)}`}
            </Text>
        </View>
    );

    return (
        <CommonContainer>
            <CommonLoading visible={loading} message="Loading your data..." />

            <View style={styles.header}>
                <Text style={styles.welcomeText}>Hello, {userData?.name}</Text>
                <Text style={styles.balanceLabel}>Current Balance</Text>
                <Text style={styles.balanceAmount}>₹ {userData?.balance || '0.00'}</Text>
            </View>

            <View style={styles.actionContainer}>
                <View style={{ flex: 1, marginRight: 10 }}>
                    <CommonButton
                        title="Send Money"
                        backgroundColor={Colors.secondary}
                        onPress={() => navigation.navigate('SendMoney')}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <CommonButton
                        title="Sign Out"
                        backgroundColor={Colors.error}
                        onPress={handleSignOut}
                    />
                </View>
            </View>

            <View style={styles.listContainer}>
                <Text style={styles.sectionTitle}>Recent Transactions</Text>
                <FlatList
                    data={transactions}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[Colors.primary]} />
                    }
                    contentContainerStyle={[
                        { paddingBottom: 20, paddingHorizontal: 20 },
                        transactions.length === 0 && { flex: 1, justifyContent: 'center' }
                    ]}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={() => (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyTitle}>No Transactions Yet</Text>
                            <Text style={styles.emptySubtitle}>
                                Your transaction history will appear here once you start sending or receiving money.
                            </Text>
                        </View>
                    )}
                />
            </View>
        </CommonContainer>
    );
};

const styles = StyleSheet.create({
    header: {
        backgroundColor: Colors.primary,
        padding: 30,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        alignItems: 'center'
    },
    welcomeText: {
        color: Colors.rgba(255, 255, 255, 0.7),
        fontSize: 16,
        marginBottom: 10
    },
    balanceLabel: {
        color: Colors.white,
        fontSize: 14,
        opacity: 0.8
    },
    balanceAmount: {
        color: Colors.white,
        fontSize: 36,
        fontWeight: '800',
        marginTop: 5
    },
    actionContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginTop: -25
    },
    listContainer: {
        flex: 1,
        marginTop: 20
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 15,
        paddingHorizontal: 20
    },
    transactionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 15,
        borderRadius: 15,
        marginBottom: 12,
        elevation: 2,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    transactionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text
    },
    transactionDate: {
        fontSize: 12,
        color: Colors.placeholder,
        marginTop: 3
    },
    transactionAmount: {
        fontSize: 16,
        fontWeight: '700'
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 10,
    },
    emptySubtitle: {
        fontSize: 14,
        color: Colors.placeholder,
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default HomeScreen;