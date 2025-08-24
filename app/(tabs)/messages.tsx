import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card';
import { Avatar } from '../../components/Avatar';
import { Badge } from '../../components/Badge';
import { Colors } from '../../constants/colors';

export default function MessagesScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const conversations = [
    {
      id: 1,
      mentor: {
        name: 'Carlos Mendes',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        specialty: 'React Native',
        online: true
      },
      lastMessage: 'Perfeito! Você está no caminho certo. Continue praticando.',
      time: '10:30',
      unread: 0,
    },
    {
      id: 2,
      mentor: {
        name: 'Ana Costa',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c9dc?w=40&h=40&fit=crop&crop=face',
        specialty: 'UI/UX Design',
        online: false
      },
      lastMessage: 'Vou revisar seu projeto e te dou um feedback.',
      time: 'Ontem',
      unread: 2,
    },
    {
      id: 3,
      mentor: {
        name: 'Roberto Silva',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        specialty: 'Marketing Digital',
        online: true
      },
      lastMessage: 'Obrigado pela explicação!',
      time: '2 dias',
      unread: 0,
    },
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.mentor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderConversation = ({ item }: { item: any }) => (
    <TouchableOpacity>
      <Card style={{ marginBottom: 12 }}>
        <View className="flex-row items-center">
          <View className="relative mr-3">
            <Avatar source={item.mentor.avatar} name={item.mentor.name} size={48} />
            {item.mentor.online && (
              <View className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
            )}
          </View>

          <View className="flex-1">
            <View className="flex-row items-center justify-between mb-1">
              <Text className="font-medium text-gray-800">{item.mentor.name}</Text>
              <View className="flex-row items-center">
                {item.unread > 0 && (
                  <Badge text={item.unread.toString()} variant="success" size="sm" style={{ marginRight: 8 }} />
                )}
                <Text className="text-xs text-gray-500">{item.time}</Text>
              </View>
            </View>
            <Text className="text-sm text-gray-600 mb-1">{item.mentor.specialty}</Text>
            <Text className="text-sm text-gray-500" numberOfLines={1}>{item.lastMessage}</Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-6 border-b border-gray-100">
        <Text className="text-xl font-semibold text-gray-800 mb-4">Mensagens</Text>
        
        {/* Search */}
        <View className="relative">
          <Input
            placeholder="Buscar conversas..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={{ paddingLeft: 40 }}
          />
          <Ionicons 
            name="search" 
            size={20} 
            color={Colors.textSecondary} 
            style={{ position: 'absolute', left: 12, top: 16 }}
          />
        </View>
      </View>

      {/* Conversations List */}
      <View className="flex-1 p-4">
        {filteredConversations.length > 0 ? (
          <FlatList
            data={filteredConversations}
            renderItem={renderConversation}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Ionicons name="chatbubble-outline" size={64} color={Colors.textSecondary} />
            <Text className="text-gray-600 mt-4">Nenhuma conversa encontrada</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}