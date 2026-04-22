import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    ScrollView
} from 'react-native';
import auth from '@react-native-firebase/auth';
import CommonInput from '../components/CommonInput';
import CommonButton from '../components/CommonButton';
import CommonLoading from '../components/CommonLoading';
import { Colors } from '../theme/Colors';
import CommonContainer from '../components/CommonContainer';
import { validateEmail } from './../utils/general';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handleLogin = async () => {
        let currentErrors = {};

        if (!email) {
            currentErrors.email = "Email address is required";
        } else if (!validateEmail(email)) {
            currentErrors.email = "Please enter a valid email address";
        }

        if (!password) {
            currentErrors.password = "Password is required";
        } else if (password.length < 6) {
            currentErrors.password = "Password must be at least 6 characters";
        }

        if (Object.keys(currentErrors).length > 0) {
            setErrors(currentErrors);
            return;
        }

        setErrors({});
        setIsLoading(true);

        try {
            await auth().signInWithEmailAndPassword(email, password);
        } catch (error) {
            if (error.code === 'auth/user-not-found') {
                setErrors({ email: "No account found with this email" });
            } else if (error.code === 'auth/wrong-password') {
                setErrors({ password: "Incorrect password" });
            } else if (error.code === 'auth/invalid-credential') {
                setErrors({ password: "Invalid credentials" });
            } else {
                setErrors({ general: "Authentication failed. Please try again." });
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <CommonContainer>
            <CommonLoading visible={isLoading} message="Authenticating..." />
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
                        <Text style={styles.header}>Welcome Back</Text>
                        <Text style={styles.subHeader}>Sign in to your account</Text>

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

                        {errors.general && <Text style={[styles.errorText, { textAlign: 'center', marginTop: 0 }]}>{errors.general}</Text>}

                        <View>
                            <CommonButton title="Sign In" onPress={handleLogin} />
                        </View>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Don't have an account? </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                                <Text style={styles.link}>Create Account</Text>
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
        color: Colors.gray
    },
    link: {
        color: Colors.primary,
        fontWeight: '700'
    }
});

export default LoginScreen;