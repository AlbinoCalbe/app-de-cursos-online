import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Colors } from '../constants/colors';

export default function SubscriptionScreen() {
  const { subscription, updateSubscription } = useAuth();

  const plans = [
    {
      id: 'free' as const,
      name: 'Gratuito',
      price: 'R$ 0',
      period: 'para sempre',
      icon: 'star',
      color: Colors.textSecondary,
      features: [
        'Acesso limitado às explicações básicas',
        'Exercícios básicos',
        'Suporte da comunidade',
        'Progresso básico'
      ],
      limitations: [
        'Apenas conteúdo gratuito',
        'Exercícios limitados',
        'Sem certificados'
      ]
    },
    {
      id: 'pro' as const,
      name: 'Pro',
      price: 'R$ 29,90',
      period: 'por mês',
      icon: 'diamond',
      color: Colors.info,
      popular: true,
      features: [
        'Acesso a explicações intermediárias',
        'Todos os exercícios básicos e intermediários',
        'Suporte prioritário',
        'Progresso detalhado',
        'Certificados de conclusão',
        'Download de materiais'
      ]
    },
    {
      id: 'pro-plus' as const,
      name: 'Pro Plus',
      price: 'R$ 49,90',
      period: 'por mês',
      icon: 'flash',
      color: '#8b5cf6',
      features: [
        'Acesso completo a todas as explicações',
        'Todos os exercícios disponíveis',
        'Suporte VIP',
        'Análise avançada de progresso',
        'Certificados premium',
        'Download ilimitado',
        'Acesso antecipado a novos conteúdos',
        'Sessões de mentoria mensais'
      ]
    }
  ];

  const handleSelectPlan = (planId: 'free' | 'pro' | 'pro-plus') => {
    if (planId === subscription) return;
    
    Alert.alert(
      'Confirmar mudança de plano',
      `Deseja alterar para o plano ${plans.find(p => p.id === planId)?.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Confirmar', 
          onPress: () => {
            updateSubscription(planId);
            Alert.alert('Sucesso', 'Plano alterado com sucesso!');
            router.back();
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-8" style={{ backgroundColor: '#8b5cf6' }}>
        <View className="flex-row items-center mb-4">
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <View>
            <Text className="text-2xl font-bold text-white">Escolha seu plano</Text>
            <Text className="text-white/80">Desbloqueie todo o potencial do EduApp</Text>
          </View>
        </View>

        <View className="bg-white/10 rounded-lg p-4">
          <Text className="font-semibold text-white mb-2">✨ Oferta especial</Text>
          <Text className="text-sm text-white/90">
            Primeira semana grátis em qualquer plano pago!
          </Text>
        </View>
      </View>

      {/* Plans */}
      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        {plans.map((plan) => {
          const isCurrentPlan = plan.id === subscription;
          
          return (
            <Card 
              key={plan.id}
              style={{ 
                marginBottom: 16,
                borderWidth: 2,
                borderColor: plan.popular ? Colors.info : isCurrentPlan ? Colors.success : 'transparent'
              }}
            >
              {plan.popular && (
                <View className="absolute top-0 right-0 bg-blue-500 px-3 py-1 rounded-bl-lg">
                  <Text className="text-white text-xs font-medium">Mais popular</Text>
                </View>
              )}
              
              {isCurrentPlan && (
                <View className="absolute top-0 right-0 bg-green-500 px-3 py-1 rounded-bl-lg">
                  <Text className="text-white text-xs font-medium">Plano atual</Text>
                </View>
              )}

              <View className="flex-row items-center mb-4">
                <View 
                  className="w-12 h-12 rounded-lg items-center justify-center mr-3"
                  style={{ backgroundColor: plan.color }}
                >
                  <Ionicons name={plan.icon as any} size={24} color="white" />
                </View>
                <View>
                  <Text className="text-xl font-semibold text-gray-800">{plan.name}</Text>
                  <View className="flex-row items-baseline">
                    <Text className="text-2xl font-bold text-gray-800">{plan.price}</Text>
                    <Text className="text-sm text-gray-600 ml-1">{plan.period}</Text>
                  </View>
                </View>
              </View>

              <View className="mb-6">
                {plan.features.map((feature, index) => (
                  <View key={index} className="flex-row items-start mb-2">
                    <Ionicons name="checkmark" size={16} color={Colors.success} style={{ marginTop: 2, marginRight: 8 }} />
                    <Text className="text-sm text-gray-700 flex-1">{feature}</Text>
                  </View>
                ))}
                
                {plan.limitations && (
                  <View className="border-t border-gray-200 pt-3 mt-3">
                    <Text className="text-xs text-gray-500 mb-2">Limitações:</Text>
                    {plan.limitations.map((limitation, index) => (
                      <View key={index} className="flex-row items-start mb-1">
                        <View className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2" />
                        <Text className="text-xs text-gray-500 flex-1">{limitation}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>

              <Button
                title={
                  isCurrentPlan 
                    ? 'Plano atual' 
                    : plan.id === 'free' 
                    ? 'Continuar gratuito'
                    : `Assinar ${plan.name}`
                }
                onPress={() => handleSelectPlan(plan.id)}
                disabled={isCurrentPlan}
                style={{
                  backgroundColor: isCurrentPlan 
                    ? Colors.success 
                    : plan.popular 
                    ? Colors.info 
                    : plan.id === 'pro-plus' 
                    ? '#8b5cf6' 
                    : Colors.textSecondary
                }}
              />

              {plan.id !== 'free' && !isCurrentPlan && (
                <Text className="text-xs text-center text-gray-500 mt-2">
                  Cancele a qualquer momento
                </Text>
              )}
            </Card>
          );
        })}

        {/* FAQ Section */}
        <Card style={{ marginTop: 16 }}>
          <Text className="text-lg font-semibold text-gray-800 mb-4">Perguntas frequentes</Text>
          <View className="space-y-4">
            <View className="mb-4">
              <Text className="font-medium text-gray-800 mb-1">Posso mudar de plano a qualquer momento?</Text>
              <Text className="text-gray-600 text-sm">Sim, você pode fazer upgrade ou downgrade do seu plano a qualquer momento.</Text>
            </View>
            <View className="mb-4">
              <Text className="font-medium text-gray-800 mb-1">Como funciona a primeira semana grátis?</Text>
              <Text className="text-gray-600 text-sm">Você tem 7 dias para testar qualquer plano pago sem custo. Cancele antes do fim do período se não gostar.</Text>
            </View>
            <View>
              <Text className="font-medium text-gray-800 mb-1">Os certificados são reconhecidos?</Text>
              <Text className="text-gray-600 text-sm">Nossos certificados são digitais e podem ser compartilhados em redes profissionais como LinkedIn.</Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}