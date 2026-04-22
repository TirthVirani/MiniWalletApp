import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Alert,
    TouchableOpacity,
    KeyboardAvoidingView,
    ScrollView
} from 'react-native';
import { Colors } from '../theme/Colors';
import CommonInput from '../components/CommonInput';
import CommonButton from '../components/CommonButton';
import CommonLoading from '../components/CommonLoading';
import { walletService } from '../api/walletService';
import useUserStore from '../store/useUserStore';
import { userService } from '../api/userService';
import CommonContainer from '../components/CommonContainer';

const SendMoneyScreen = ({ navigation }) => {
    const { userData, setUserData } = useUserStore();
    const currentBalance = userData?.balance || 0;

    const [recipient, setRecipient] = useState('');
    const [amount, setAmount] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handleTransfer = async () => {
        let currentErrors = {};
        const numAmount = parseFloat(amount);

        if (!recipient) currentErrors.recipient = "Recipient ID or Email is required";
        if (!amount || isNaN(numAmount) || numAmount <= 0) {
            currentErrors.amount = "Please enter a valid amount";
        } else if (numAmount > currentBalance) {
            currentErrors.amount = "Insufficient balance!";
        }

        if (Object.keys(currentErrors).length > 0) {
            setErrors(currentErrors);
            return;
        }

        setErrors({});
        setIsLoading(true);

        try {
            const transactionPayload = {
                date: new Date().toISOString(),
                amount: numAmount,
                senderId: userData?.uid,
                recipient: recipient,
                type: 'debit',
                title: `Transfer to ${recipient}`
            };
            await walletService.sendMoney(transactionPayload);

            const newBalance = currentBalance - numAmount;

            await userService.updateProfile(userData?.uid, { balance: newBalance });
            setUserData({ ...userData, balance: newBalance });

            setIsLoading(false);

            Alert.alert(
                "Transaction Successful",
                `₹${numAmount} has been sent to ${recipient}. Your new balance is ₹${newBalance}.`,
                [{ text: "Done", onPress: () => navigation.navigate('Home') }]
            );

        } catch (error) {
            setIsLoading(false);
            Alert.alert("Transaction Failed", "Could not complete the transfer. Please try again.");
        }
    };

    return (
        <CommonContainer>
            <CommonLoading visible={isLoading} message="Processing Transaction..." />
            <KeyboardAvoidingView
                behavior={'padding'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.content}>
                        <Text style={styles.header}>Send Money</Text>
                        <Text style={styles.balanceInfo}>Available Balance: ₹{currentBalance}</Text>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Recipient</Text>
                            <CommonInput
                                placeholder="Enter Recipient ID or Email"
                                value={recipient}
                                onChangeText={(text) => { setRecipient(text); setErrors({ ...errors, recipient: null }); }}
                            />
                            {errors.recipient && <Text style={styles.errorText}>{errors.recipient}</Text>}
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Amount</Text>
                            <CommonInput
                                placeholder="0.00"
                                value={amount}
                                onChangeText={(text) => { setAmount(text); setErrors({ ...errors, amount: null }); }}
                                keyboardType="numeric"
                            />
                            {errors.amount && <Text style={styles.errorText}>{errors.amount}</Text>}
                        </View>

                        <View>
                            <CommonButton title="Confirm Transfer" onPress={handleTransfer} />
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => navigation.goBack()}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </CommonContainer>
    );
};

const styles = StyleSheet.create({
    content: {
        flex: 1,
        padding: 25,
        justifyContent: 'center'
    },
    header: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 5
    },
    balanceInfo: {
        fontSize: 16,
        color: Colors.primary,
        fontWeight: '600',
        marginBottom: 30
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#444',
        marginBottom: 8
    },
    inputGroup: {
        marginBottom: 10
    },
    errorText: {
        color: Colors.error,
        fontSize: 12,
        marginTop: -10,
        marginBottom: 5,
        marginLeft: 5
    },
    cancelButton: {
        marginTop: 15,
        alignItems: 'center'
    },
    cancelText: {
        color: Colors.placeholder,
        fontSize: 16,
        fontWeight: '600'
    }
});

export default SendMoneyScreen;