import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Colors } from '../../constants/colors';

export default function ExploreScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Programação', 'Design', 'Marketing', 'Negócios', 'Fotografia', 'Música'];

  const courses = [
    {
      id: 1,
      title: 'React Native do Zero ao Avançado',
      instructor: 'Carlos Mendes',
      category: 'Programação',
      rating: 4.8,
      students: 3245,
      duration: '12h 30min',
      price: 'R$ 149,90',
      level: 'Intermediário',
    },
    {
      id: 2,
      title: 'UI/UX Design Completo',
      instructor: 'Juliana Ferreira',
      category: 'Design',
      rating: 4.9,
      students: 2156,
      duration: '8h 45min',
      price: 'R$ 129,90',
      level: 'Iniciante',
    },
    {
      id: 3,
      title: 'Marketing Digital 2024',
      instructor: 'Roberto Silva',
      category: 'Marketing',
      rating: 4.7,
      students: 1876,
      duration: '10h 20min',
      price: 'R$ 199,90',
      level: 'Intermediário',
    },
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Iniciante': return 'success';
      case 'Intermediário': return 'warning';
      case 'Avançado': return 'error';
      default: return 'secondary';
    }
  };

  const renderCourse = ({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => router.push(`/course/${item.id}`)}>
      <Card style={{ marginBottom: 16 }}>
        <View className="flex-row">
          <View className="w-24 h-20 bg-gray-200 rounded-lg mr-4" />
          <View className="flex-1">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="font-semibold text-gray-800 text-sm flex-1">{item.title}</Text>
              <Badge text={item.price} variant="success" size="sm" style={{ marginLeft: 8 }} />
            </View>
            <Text className="text-gray-600 text-xs mb-2">{item.instructor}</Text>
            <View className="flex-row items-center mb-2">
              <View className="flex-row items-center mr-3">
                <Ionicons name="star" size={12} color={Colors.warning} />
                <Text className="text-xs text-gray-600 ml-1">{item.rating}</Text>
              </View>
              <View className="flex-row items-center mr-3">
                <Ionicons name="people" size={12} color={Colors.textSecondary} />
                <Text className="text-xs text-gray-600 ml-1">{item.students.toLocaleString()}</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="time" size={12} color={Colors.textSecondary} />
                <Text className="text-xs text-gray-600 ml-1">{item.duration}</Text>
              </View>
            </View>
            <View className="flex-row items-center justify-between">
              <Badge 
                text={item.level} 
                variant={getLevelColor(item.level) as any} 
                size="sm" 
              />
              <Text className="text-xs text-gray-500">{item.category}</Text>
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
        <Text className="text-xl font-semibold text-gray-800 mb-4">Explorar cursos</Text>
        
        {/* Search Bar */}
        <View className="relative mb-4">
          <Input
            placeholder="Buscar cursos, instrutores..."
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

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row">
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                className={`px-4 py-2 rounded-full mr-2 ${
                  selectedCategory === category 
                    ? 'bg-green-500' 
                    : 'bg-gray-200'
                }`}
                onPress={() => setSelectedCategory(category)}
              >
                <Text className={`text-sm font-medium ${
                  selectedCategory === category 
                    ? 'text-white' 
                    : 'text-gray-600'
                }`}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Results */}
      <View className="flex-1 px-4 py-4">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-gray-600">
            {filteredCourses.length} cursos encontrados
          </Text>
          <TouchableOpacity className="flex-row items-center">
            <Text className="text-sm text-gray-500 mr-1">Filtrar</Text>
            <Ionicons name="filter" size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredCourses}
          renderItem={renderCourse}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}