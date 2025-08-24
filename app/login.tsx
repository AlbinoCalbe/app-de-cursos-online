import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Colors } from '../constants/colors';

export default function LoginScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'signup' | 'otp'>('login');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [otpEmail, setOtpEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!loginForm.email || !loginForm.password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    setLoading(true);
    try {
      await login(loginForm.email, loginForm.password);
      router.replace('/(tabs)/home');
    } catch (error) {
      Alert.alert('Erro', 'Credenciais inválidas');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!signupForm.name || !signupForm.email || !signupForm.password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    if (signupForm.password !== signupForm.confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem');
      return;
    }

    setLoading(true);
    try {
      await login(signupForm.email, signupForm.password);
      router.replace('/(tabs)/home');
    } catch (error) {
      Alert.alert('Erro', 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPRequest = () => {
    if (!otpEmail) {
      Alert.alert('Erro', 'Digite seu email');
      return;
    }
    Alert.alert('Código enviado', 'Verifique seu email');
  };

  const renderTabButton = (tab: 'login' | 'signup' | 'otp', title: string) => (
    <TouchableOpacity
      className={`flex-1 py-3 px-4 rounded-lg ${
        activeTab === tab ? 'bg-white' : 'bg-transparent'
      }`}
      onPress={() => setActiveTab(tab)}
    >
      <Text className={`text-center font-medium ${
        activeTab === tab ? 'text-gray-800' : 'text-gray-600'
      }`}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-green-50 to-emerald-100">
      <ScrollView className="flex-1 px-4 py-8">
        {/* Header */}
        <View className="items-center mb-8">
          <View className="w-16 h-16 bg-green-500 rounded-2xl items-center justify-center mb-4">
            <Ionicons name="school" size={32} color="white" />
          </View>
          <Text className="text-2xl font-semibold text-gray-800 mb-2">EduApp</Text>
          <Text className="text-gray-600">Aprenda no seu ritmo, onde estiver</Text>
        </View>

        {/* Card */}
        <View className="bg-white rounded-xl shadow-xl p-6">
          {/* Tabs */}
          <View className="bg-gray-100 rounded-xl p-1 mb-6">
            <View className="flex-row">
              {renderTabButton('login', 'Entrar')}
              {renderTabButton('signup', 'Cadastrar')}
              {renderTabButton('otp', 'OTP')}
            </View>
          </View>

          {/* Login Tab */}
          {activeTab === 'login' && (
            <View>
              <Text className="text-xl font-semibold text-gray-800 text-center mb-2">
                Bem-vindo de volta!
              </Text>
              <Text className="text-gray-600 text-center mb-6">
                Entre na sua conta para continuar aprendendo
              </Text>

              <Input
                label="Email"
                value={loginForm.email}
                onChangeText={(text) => setLoginForm({ ...loginForm, email: text })}
                keyboardType="email-address"
                autoCapitalize="none"
                className="mb-4"
              />

              <View className="relative mb-4">
                <Input
                  label="Senha"
                  value={loginForm.password}
                  onChangeText={(text) => setLoginForm({ ...loginForm, password: text })}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  className="absolute right-3 top-9"
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons 
                    name={showPassword ? 'eye-off' : 'eye'} 
                    size={20} 
                    color={Colors.textSecondary} 
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity className="self-end mb-6">
                <Text className="text-green-600 text-sm">Esqueceu a senha?</Text>
              </TouchableOpacity>

              <Button
                title="Entrar"
                onPress={handleLogin}
                loading={loading}
                style={{ marginBottom: 24 }}
              />

              {/* Social Login */}
              <View className="items-center mb-6">
                <Text className="text-gray-500 text-xs uppercase">Ou continue com</Text>
              </View>

              <Button
                title="Continuar com Google"
                onPress={() => handleLogin()}
                variant="outline"
                style={{ marginBottom: 12 }}
                icon={<Ionicons name="logo-google" size={20} color={Colors.text} />}
              />

              <Button
                title="Continuar com Apple"
                onPress={() => handleLogin()}
                variant="outline"
                icon={<Ionicons name="logo-apple" size={20} color={Colors.text} />}
              />
            </View>
          )}

          {/* Signup Tab */}
          {activeTab === 'signup' && (
            <View>
              <Text className="text-xl font-semibold text-gray-800 text-center mb-2">
                Crie sua conta
              </Text>
              <Text className="text-gray-600 text-center mb-6">
                Comece sua jornada de aprendizado hoje
              </Text>

              <Input
                label="Nome completo"
                value={signupForm.name}
                onChangeText={(text) => setSignupForm({ ...signupForm, name: text })}
                className="mb-4"
              />

              <Input
                label="Email"
                value={signupForm.email}
                onChangeText={(text) => setSignupForm({ ...signupForm, email: text })}
                keyboardType="email-address"
                autoCapitalize="none"
                className="mb-4"
              />

              <Input
                label="Senha"
                value={signupForm.password}
                onChangeText={(text) => setSignupForm({ ...signupForm, password: text })}
                secureTextEntry={!showPassword}
                className="mb-4"
              />

              <Input
                label="Confirmar senha"
                value={signupForm.confirmPassword}
                onChangeText={(text) => setSignupForm({ ...signupForm, confirmPassword: text })}
                secureTextEntry={true}
                className="mb-6"
              />

              <Button
                title="Criar conta"
                onPress={handleSignup}
                loading={loading}
                style={{ marginBottom: 24 }}
              />

              {/* Social Login */}
              <View className="items-center mb-6">
                <Text className="text-gray-500 text-xs uppercase">Ou cadastre-se com</Text>
              </View>

              <Button
                title="Continuar com Google"
                onPress={() => handleSignup()}
                variant="outline"
                style={{ marginBottom: 12 }}
                icon={<Ionicons name="logo-google" size={20} color={Colors.text} />}
              />

              <Button
                title="Continuar com Apple"
                onPress={() => handleSignup()}
                variant="outline"
                icon={<Ionicons name="logo-apple" size={20} color={Colors.text} />}
              />
            </View>
          )}

          {/* OTP Tab */}
          {activeTab === 'otp' && (
            <View>
              <Text className="text-xl font-semibold text-gray-800 text-center mb-2">
                Entrar com código
              </Text>
              <Text className="text-gray-600 text-center mb-6">
                Enviaremos um código de verificação para seu email
              </Text>

              <Input
                label="Digite seu email"
                value={otpEmail}
                onChangeText={setOtpEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                className="mb-6"
              />

              <Button
                title="Enviar código"
                onPress={handleOTPRequest}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}