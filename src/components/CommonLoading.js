import React from 'react';
import { View, ActivityIndicator, StyleSheet, Modal, Text } from 'react-native';
import { Colors } from '../theme/Colors';

const CommonLoading = ({ visible, message = "Please wait..." }) => {
    return (
        <Modal
            transparent={true}
            animationType="fade"
            visible={visible}
            onRequestClose={() => { }}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                    {message ? <Text style={styles.message}>{message}</Text> : null}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: Colors.rgba(0, 0, 0, 0.5),
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: 150,
        padding: 20,
        backgroundColor: Colors.white,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
    },
    message: {
        marginTop: 15,
        fontSize: 14,
        color: Colors.text,
        fontWeight: '600',
        textAlign: 'center',
    },
});

export default CommonLoading;