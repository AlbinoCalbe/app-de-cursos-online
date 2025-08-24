import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../../components/Card';
import { Avatar } from '../../components/Avatar';
import { ProgressBar } from '../../components/ProgressBar';
import { Badge } from '../../components/Badge';
import { Colors } from '../../constants/colors';

export default function HomeScreen() {
  const { user } = useAuth();

  const continueCourses = [
    {
      id: 1,
      title: 'React Native Avançado',
      instructor: 'Maria Silva',
      progress: 75,
      duration: '4h 30min',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Design System UI/UX',
      instructor: 'João Santos',
      progress: 45,
      duration: '6h 15min',
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=300&h=200&fit=crop'
    }
  ];

  const categories = [
    { id: 1, name: 'Programação', icon: 'code-slash', courses: 142, color: Colors.info },
    { id: 2, name: 'Design', icon: 'color-palette', courses: 89, color: '#8b5cf6' },
    { id: 3, name: 'Marketing', icon: 'trending-up', courses: 67, color: Colors.warning },
    { id: 4, name: 'Negócios', icon: 'briefcase', courses: 54, color: Colors.success },
  ];

  const popularCourses = [
    {
      id: 3,
      title: 'Flutter para Iniciantes',
      instructor: 'Ana Costa',
      rating: 4.8,
      students: 1234,
      price: 'R$ 89,90',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Figma Masterclass',
      instructor: 'Pedro Lima',
      rating: 4.9,
      students: 2156,
      price: 'R$ 129,90',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=300&h=200&fit=crop'
    }
  ];

  const renderContinueCourse = ({ item }: { item: any }) => (
    <Card style={{ marginRight: 16, width: 280 }}>
      <View className="flex-row">
        <View className="w-20 h-16 bg-gray-200 rounded-lg mr-3 items-center justify-center">
          <Ionicons name="play" size={24} color={Colors.primary} />
        </View>
        <View className="flex-1">
          <Text className="font-semibold text-gray-800 text-sm mb-1">{item.title}</Text>
          <Text className="text-gray-600 text-xs mb-2">{item.instructor}</Text>
          <View className="flex-row items-center justify-between">
            <View className="flex-1 mr-3">
              <ProgressBar progress={item.progress} height={4} />
              <Text className="text-xs text-gray-500 mt-1">{item.progress}% concluído</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="time" size={12} color={Colors.textSecondary} />
              <Text className="text-xs text-gray-500 ml-1">{item.duration}</Text>
            </View>
          </View>
        </View>
      </View>
    </Card>
  );

  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity 
      className="items-center mr-6"
      onPress={() => router.push('/explore')}
    >
      <View 
        className="w-16 h-16 rounded-full items-center justify-center mb-2"
        style={{ backgroundColor: item.color }}
      >
        <Ionicons name={item.icon as any} size={24} color="white" />
      </View>
      <Text className="text-xs font-medium text-gray-800 text-center">{item.name}</Text>
      <Text className="text-xs text-gray-500">{item.courses}</Text>
    </TouchableOpacity>
  );

  const renderPopularCourse = ({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => router.push(`/course/${item.id}`)}>
      <Card style={{ marginBottom: 16 }}>
        <View className="flex-row">
          <View className="w-20 h-16 bg-gray-200 rounded-lg mr-3" />
          <View className="flex-1">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="font-semibold text-gray-800 text-sm flex-1">{item.title}</Text>
              <Badge text={item.price} variant="success" size="sm" style={{ marginLeft: 8 }} />
            </View>
            <Text className="text-gray-600 text-xs mb-2">{item.instructor}</Text>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Ionicons name="star" size={12} color={Colors.warning} />
                <Text className="text-xs text-gray-600 ml-1">{item.rating}</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="people" size={12} color={Colors.textSecondary} />
                <Text className="text-xs text-gray-600 ml-1">{item.students.toLocaleString()} alunos</Text>
              </View>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-6 border-b border-gray-100">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <Avatar 
              source={user?.avatar} 
              name={user?.name} 
              size={48} 
              style={{ marginRight: 12 }}
            />
            <View>
              <Text className="text-xl font-semibold text-gray-800">
                Olá, {user?.name?.split(' ')[0]}!
              </Text>
              <Text className="text-gray-600 text-sm">Pronta para aprender hoje?</Text>
            </View>
          </View>
          <View className="flex-row items-center">
            <TouchableOpacity className="mr-3 relative">
              <Ionicons name="notifications" size={24} color={Colors.textSecondary} />
              <View className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/explore')}>
              <Ionicons name="search" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Continue Assistindo */}
        <View className="py-6">
          <View className="flex-row items-center justify-between px-4 mb-4">
            <Text className="text-lg font-semibold text-gray-800">Continue assistindo</Text>
            <TouchableOpacity>
              <Text className="text-green-600 font-medium">Ver todos</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={continueCourses}
            renderItem={renderContinueCourse}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          />
        </View>

        {/* Categorias */}
        <View className="py-6">
          <Text className="text-lg font-semibold text-gray-800 mb-4 px-4">Categorias</Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          />
        </View>

        {/* Cursos Populares */}
        <View className="py-6 px-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-semibold text-gray-800">Cursos populares</Text>
            <TouchableOpacity>
              <Text className="text-green-600 font-medium">Ver todos</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={popularCourses}
            renderItem={renderPopularCourse}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}