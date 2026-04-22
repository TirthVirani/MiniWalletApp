import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors } from './../theme/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CommonContainer = ({ children }) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { marginBottom: insets.bottom, marginTop: insets.top }]}>
            {children}
        </View>
    )
}

export default CommonContainer

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        // paddingHorizontal: 10,
        backgroundColor: Colors.background
    }
})