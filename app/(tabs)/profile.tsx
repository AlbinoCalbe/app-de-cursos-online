import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../../components/Card';
import { Avatar } from '../../components/Avatar';
import { Badge } from '../../components/Badge';
import { ProgressBar } from '../../components/ProgressBar';
import { Button } from '../../components/Button';
import { Colors } from '../../constants/colors';

export default function ProfileScreen() {
  const { user, logout, subscription } = useAuth();
  const [notifications, setNotifications] = useState(true);

  const stats = [
    { label: 'Cursos Concluídos', value: 12, color: Colors.success },
    { label: 'Certificados', value: 8, color: Colors.info },
    { label: 'Horas de Estudo', value: '156h', color: '#8b5cf6' },
    { label: 'Sequência', value: '7 dias', color: Colors.warning },
  ];

  const certificates = [
    {
      id: 1,
      title: 'React Native Fundamentals',
      date: '15 Jan 2024',
      instructor: 'Carlos Mendes'
    },
    {
      id: 2,
      title: 'UI/UX Design Essentials',
      date: '28 Dez 2023',
      instructor: 'Ana Costa'
    },
    {
      id: 3,
      title: 'JavaScript Avançado',
      date: '10 Dez 2023',
      instructor: 'Pedro Lima'
    }
  ];

  const achievements = [
    { title: 'Primeira Semana', icon: 'flame', completed: true },
    { title: 'Maratonista', icon: 'fitness', completed: true },
    { title: 'Especialista', icon: 'school', completed: false, progress: 60 },
    { title: 'Dedicado', icon: 'trophy', completed: false, progress: 23 }
  ];

  const menuItems = [
    {
      icon: 'settings',
      title: 'Configurações da conta',
      subtitle: 'Gerenciar dados pessoais',
      onPress: () => {}
    },
    {
      icon: 'notifications',
      title: 'Notificações',
      subtitle: 'Configurar alertas',
      onPress: () => setNotifications(!notifications),
      rightElement: (
        <View className={`w-12 h-6 rounded-full ${notifications ? 'bg-green-500' : 'bg-gray-300'} justify-center`}>
          <View className={`w-5 h-5 bg-white rounded-full ${notifications ? 'ml-6' : 'ml-1'}`} />
        </View>
      )
    },
    {
      icon: 'shield-checkmark',
      title: 'Privacidade e segurança',
      subtitle: 'Controlar dados e acesso',
      onPress: () => {}
    },
    {
      icon: 'download',
      title: 'Downloads',
      subtitle: 'Gerenciar conteúdo offline',
      onPress: () => {}
    },
    {
      icon: 'help-circle',
      title: 'Ajuda e suporte',
      subtitle: 'Central de atendimento',
      onPress: () => {}
    }
  ];

  const handleLogout = () => {
    Alert.alert(
      'Sair da conta',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Sair', 
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/login');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-6">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-xl font-semibold text-gray-800">Perfil</Text>
          <TouchableOpacity>
            <Ionicons name="share" size={24} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* User Info */}
        <View className="flex-row items-center mb-6">
          <View className="relative">
            <Avatar source={user?.avatar} name={user?.name} size={80} />
            <TouchableOpacity className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full items-center justify-center">
              <Ionicons name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>

          <View className="flex-1 ml-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-lg font-semibold text-gray-800">{user?.name}</Text>
              <TouchableOpacity className="ml-2">
                <Ionicons name="create" size={16} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <View className="mb-1">
              <View className="flex-row items-center mb-1">
                <Ionicons name="mail" size={16} color={Colors.textSecondary} />
                <Text className="text-sm text-gray-600 ml-2">{user?.email}</Text>
              </View>
              <View className="flex-row items-center mb-1">
                <Ionicons name="location" size={16} color={Colors.textSecondary} />
                <Text className="text-sm text-gray-600 ml-2">São Paulo, SP</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="calendar" size={16} color={Colors.textSecondary} />
                <Text className="text-sm text-gray-600 ml-2">Membro desde Janeiro 2024</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View className="flex-row justify-between mb-6">
          {stats.map((stat, index) => (
            <View key={index} className="items-center">
              <Text className="text-xl font-bold" style={{ color: stat.color }}>{stat.value}</Text>
              <Text className="text-xs text-gray-600">{stat.label}</Text>
            </View>
          ))}
        </View>

        <Button
          title="Ver todos os certificados"
          onPress={() => {}}
          icon={<Ionicons name="medal" size={20} color="white" />}
        />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Achievements */}
        <View className="p-4">
          <Card>
            <Text className="text-lg font-semibold text-gray-800 mb-4">Conquistas recentes</Text>
            <View className="flex-row flex-wrap justify-between">
              {achievements.slice(0, 4).map((achievement, index) => (
                <View key={index} className="items-center w-1/4 mb-4">
                  <View 
                    className={`mb-2 p-2 rounded-full ${
                      achievement.completed ? 'bg-green-100' : 'bg-gray-100'
                    }`}
                  >
                    <Ionicons 
                      name={achievement.icon as any} 
                      size={24} 
                      color={achievement.completed ? Colors.success : Colors.textSecondary} 
                    />
                  </View>
                  <Text className="text-xs font-medium text-gray-800 text-center mb-1">
                    {achievement.title}
                  </Text>
                  {!achievement.completed && achievement.progress && (
                    <ProgressBar progress={achievement.progress} height={2} style={{ width: 40 }} />
                  )}
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Recent Certificates */}
        <View className="px-4 pb-4">
          <Card>
            <Text className="text-lg font-semibold text-gray-800 mb-4">Certificados recentes</Text>
            {certificates.slice(0, 3).map((cert) => (
              <View key={cert.id} className="flex-row items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <View className="flex-1">
                  <Text className="font-medium text-gray-800 text-sm">{cert.title}</Text>
                  <Text className="text-xs text-gray-600">{cert.instructor} • {cert.date}</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="download" size={20} color={Colors.textSecondary} />
                </TouchableOpacity>
              </View>
            ))}
          </Card>
        </View>

        {/* Settings Menu */}
        <View className="px-4 pb-4">
          <Card padding={0}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                className="flex-row items-center p-4 border-b border-gray-100 last:border-b-0"
                onPress={item.onPress}
              >
                <Ionicons name={item.icon as any} size={20} color={Colors.textSecondary} />
                <View className="flex-1 ml-3">
                  <Text className="font-medium text-gray-800">{item.title}</Text>
                  <Text className="text-sm text-gray-600">{item.subtitle}</Text>
                </View>
                {item.rightElement || <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />}
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        {/* Logout */}
        <View className="px-4 pb-8">
          <Button
            title="Sair da conta"
            onPress={handleLogout}
            variant="outline"
            style={{ borderColor: Colors.error }}
            textStyle={{ color: Colors.error }}
            icon={<Ionicons name="log-out" size={20} color={Colors.error} />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}