import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { Colors } from '../theme/Colors';

const CommonInput = ({ placeholder, value, onChangeText, secureTextEntry, autoCapitalize, keyboardType }) => (
    <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize || 'none'}
        keyboardType={keyboardType}
    />
);

const styles = StyleSheet.create({
    input: {
        height: 55,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 15,
        color: Colors.text,
        fontSize: 16,
    },
});

export default CommonInput;