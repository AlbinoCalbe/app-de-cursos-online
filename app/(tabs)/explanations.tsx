import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { classes } from '../../data/explanationsData';
import { Colors } from '../../constants/colors';

export default function ExplanationsScreen() {
  const { subscription } = useAuth();

  const getSubscriptionBadge = () => {
    switch (subscription) {
      case 'pro':
        return <Badge text="Pro" variant="primary" />;
      case 'pro-plus':
        return <Badge text="Pro Plus" variant="primary" style={{ backgroundColor: '#8b5cf6' }} />;
      default:
        return <Badge text="Gratuito" variant="secondary" />;
    }
  };

  const getSubscriptionColor = () => {
    switch (subscription) {
      case 'pro':
        return Colors.info;
      case 'pro-plus':
        return '#8b5cf6';
      default:
        return Colors.textSecondary;
    }
  };

  const renderClass = ({ item }: { item: any }) => {
    const totalDisciplines = item.disciplines.length;
    const freeDisciplines = item.disciplines.filter((d: any) => 
      d.topics.some((t: any) => t.requiredPlan === 'free')
    ).length;
    
    return (
      <TouchableOpacity onPress={() => router.push(`/disciplines/${item.id}`)}>
        <Card style={{ marginBottom: 16 }}>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <View 
                className="w-16 h-16 rounded-xl items-center justify-center mr-4"
                style={{ backgroundColor: Colors.primary }}
              >
                <Text className="text-white font-bold text-lg">{item.grade}º</Text>
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-800 text-lg">{item.name}</Text>
                <Text className="text-gray-600 text-sm mb-2">
                  {totalDisciplines} disciplinas disponíveis
                </Text>
                <View className="flex-row items-center">
                  <Badge text={`${freeDisciplines} gratuitas`} variant="secondary" size="sm" />
                  {subscription === 'free' && totalDisciplines > freeDisciplines && (
                    <View className="flex-row items-center ml-2">
                      <Ionicons name="lock-closed" size={12} color={Colors.warning} />
                      <Badge 
                        text={`${totalDisciplines - freeDisciplines} premium`} 
                        variant="warning" 
                        size="sm" 
                        style={{ marginLeft: 4 }}
                      />
                    </View>
                  )}
                </View>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View 
        className="px-4 py-8"
        style={{ backgroundColor: getSubscriptionColor() }}
      >
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center mr-3">
              <Ionicons name="school" size={24} color="white" />
            </View>
            <View>
              <Text className="text-2xl font-bold text-white">Explicações</Text>
              <Text className="text-white/80">Conteúdo organizado por série</Text>
            </View>
          </View>
          {getSubscriptionBadge()}
        </View>

        {/* Subscription Info */}
        <View className="bg-white/10 rounded-lg p-4 mb-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="font-semibold text-white mb-1">
                {subscription === 'free' && 'Plano Gratuito'}
                {subscription === 'pro' && 'Plano Pro'}
                {subscription === 'pro-plus' && 'Plano Pro Plus'}
              </Text>
              <Text className="text-sm text-white/80">
                {subscription === 'free' && 'Acesso limitado ao conteúdo básico'}
                {subscription === 'pro' && 'Acesso a conteúdo intermediário e avançado'}
                {subscription === 'pro-plus' && 'Acesso completo a todo conteúdo'}
              </Text>
            </View>
            {subscription === 'free' && (
              <TouchableOpacity 
                className="bg-white px-3 py-2 rounded-lg flex-row items-center"
                onPress={() => router.push('/subscription')}
              >
                <Ionicons name="diamond" size={16} color={Colors.warning} />
                <Text className="text-gray-800 font-medium ml-1">Upgrade</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      {/* Classes List */}
      <View className="flex-1 p-4">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-lg font-semibold text-gray-800">Selecione sua série</Text>
        </View>

        <FlatList
          data={classes}
          renderItem={renderClass}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
        />

        {/* Upgrade Prompt for Free Users */}
        {subscription === 'free' && (
          <Card style={{ 
            borderWidth: 2, 
            borderColor: Colors.warning, 
            borderStyle: 'dashed',
            backgroundColor: '#fef3c7',
            marginTop: 16 
          }}>
            <View className="items-center">
              <Ionicons name="diamond" size={32} color={Colors.warning} style={{ marginBottom: 8 }} />
              <Text className="font-semibold text-gray-800 mb-1">Desbloqueie todo o conteúdo</Text>
              <Text className="text-gray-600 text-sm text-center mb-3">
                Acesse explicações avançadas, exercícios extras e muito mais
              </Text>
              <Button
                title="Ver planos"
                onPress={() => router.push('/subscription')}
                style={{ backgroundColor: Colors.warning }}
              />
            </View>
          </Card>
        )}
      </View>
    </SafeAreaView>
  );
}