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
import auth from '@react-native-firebase/auth';
import CommonInput from '../components/CommonInput';
import CommonButton from '../components/CommonButton';
import { Colors } from '../theme/Colors';
import CommonContainer from '../components/CommonContainer';
import CommonLoading from '../components/CommonLoading';
import { validateEmail } from '../utils/general';
import { userService } from './../api/userService';

const SignupScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handleSignup = async () => {
        let currentErrors = {};

        if (!email) {
            currentErrors.email = "Email address is required.";
        } else if (!validateEmail(email)) {
            currentErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            currentErrors.password = "Password is required.";
        } else if (password.length < 6) {
            currentErrors.password = "Password must be at least 6 characters.";
        }

        if (!confirmPassword) {
            currentErrors.confirmPassword = "Please confirm your password.";
        } else if (password !== confirmPassword) {
            currentErrors.confirmPassword = "Passwords do not match.";
        }

        if (Object.keys(currentErrors).length > 0) {
            setErrors(currentErrors);
            return;
        }

        setErrors({});
        setIsLoading(true);

        try {
            const userCredential = await auth().createUserWithEmailAndPassword(email, password);
            const user = userCredential.user;

            const newUserPayload = {
                uid: user.uid,
                email: email,
                balance: 10000,
                name: email.split('@')[0],
            };
            await userService.addUserProfile(newUserPayload);

            Alert.alert("Success", "Account created successfully!");
        } catch (error) {
            if (error.code === 'auth/email-already-in-use') {
                setErrors({ email: "This email is already registered." });
            } else {
                Alert.alert("Registration Error", error.message);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <CommonContainer>
            <CommonLoading visible={isLoading} message="Creating Account..." />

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
                        <Text style={styles.header}>Get Started</Text>
                        <Text style={styles.subHeader}>Create an account to access all features.</Text>

                        <View style={styles.inputGroup}>
                            <CommonInput
                                placeholder="Email Address"
                                value={email}
                                onChangeText={(text) => { setEmail(text); setErrors({ ...errors, email: null }); }}
                            />
                            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                        </View>

                        <View style={styles.inputGroup}>
                            <CommonInput
                                placeholder="Password"
                                value={password}
                                onChangeText={(text) => { setPassword(text); setErrors({ ...errors, password: null }); }}
                                secureTextEntry
                            />
                            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
                        </View>

                        <View style={styles.inputGroup}>
                            <CommonInput
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChangeText={(text) => { setConfirmPassword(text); setErrors({ ...errors, confirmPassword: null }); }}
                                secureTextEntry
                            />
                            {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
                        </View>

                        <View>
                            <CommonButton title="Create Account" onPress={handleSignup} />
                        </View>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Already have an account? </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text style={styles.link}>Sign In</Text>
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
        justifyContent: 'center',
        paddingHorizontal: 30,
        paddingVertical: 20
    },
    header: {
        fontSize: 30,
        fontWeight: '800',
        color: Colors.text
    },
    subHeader: {
        fontSize: 15,
        color: Colors.placeholder,
        marginBottom: 30,
        marginTop: 5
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
    footer: {
        flexDirection: 'row',
        marginTop: 25,
        justifyContent: 'center'
    },
    footerText: {
        fontSize: 14,
        color: '#666'
    },
    link: {
        color: Colors.primary,
        fontWeight: '700'
    }
});

export default SignupScreen;