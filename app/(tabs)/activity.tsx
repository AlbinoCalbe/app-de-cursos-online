import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/Card';
import { ProgressBar } from '../../components/ProgressBar';
import { Badge } from '../../components/Badge';
import { Colors } from '../../constants/colors';

export default function ActivityScreen() {
  const [activeTab, setActiveTab] = useState<'progress' | 'achievements' | 'activity'>('progress');

  const stats = [
    { label: 'Cursos Concluídos', value: '12', icon: 'trophy', color: Colors.success },
    { label: 'Horas Estudadas', value: '156h', icon: 'time', color: Colors.info },
    { label: 'Sequência', value: '7 dias', icon: 'flame', color: Colors.warning },
    { label: 'Certificados', value: '8', icon: 'medal', color: '#8b5cf6' },
  ];

  const weeklyProgress = [
    { day: 'Dom', hours: 2, completed: true },
    { day: 'Seg', hours: 3, completed: true },
    { day: 'Ter', hours: 1.5, completed: true },
    { day: 'Qua', hours: 2.5, completed: true },
    { day: 'Qui', hours: 4, completed: true },
    { day: 'Sex', hours: 2, completed: true },
    { day: 'Sáb', hours: 3, completed: true },
  ];

  const achievements = [
    {
      id: 1,
      title: 'Primeira Semana',
      description: 'Complete 7 dias consecutivos de estudo',
      icon: 'flame',
      completed: true,
      progress: 100
    },
    {
      id: 2,
      title: 'Maratonista',
      description: 'Estude por mais de 50 horas',
      icon: 'fitness',
      completed: true,
      progress: 100
    },
    {
      id: 3,
      title: 'Especialista',
      description: 'Complete um curso avançado',
      icon: 'school',
      completed: false,
      progress: 60
    },
  ];

  const currentCourses = [
    {
      id: 1,
      title: 'Design System UI/UX',
      progress: 45,
      totalLessons: 24,
      completedLessons: 11,
      lastAccessed: '2 horas atrás'
    },
    {
      id: 2,
      title: 'Flutter para Iniciantes',
      progress: 78,
      totalLessons: 18,
      completedLessons: 14,
      lastAccessed: '1 dia atrás'
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'completed',
      title: 'Concluiu: React Native Avançado',
      time: '2 horas atrás',
      icon: 'checkmark-circle',
      color: Colors.success
    },
    {
      id: 2,
      type: 'started',
      title: 'Iniciou: Design System UI/UX',
      time: '1 dia atrás',
      icon: 'book',
      color: Colors.info
    },
  ];

  const maxHours = Math.max(...weeklyProgress.map(day => day.hours));

  const renderTabButton = (tab: typeof activeTab, title: string) => (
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

  const renderStat = ({ item }: { item: any }) => (
    <Card style={{ flex: 1, marginHorizontal: 6, alignItems: 'center' }}>
      <Ionicons name={item.icon as any} size={24} color={item.color} style={{ marginBottom: 8 }} />
      <Text className="text-2xl font-bold text-gray-800 mb-1">{item.value}</Text>
      <Text className="text-xs text-gray-600 text-center">{item.label}</Text>
    </Card>
  );

  const renderWeeklyBar = ({ item, index }: { item: any; index: number }) => (
    <View className="flex-1 items-center">
      <View 
        className="bg-green-500 rounded-t-lg mb-2"
        style={{ 
          height: (item.hours / maxHours) * 60,
          minHeight: 8,
          opacity: item.completed ? 1 : 0.4,
          width: 20
        }}
      />
      <Text className="text-xs text-gray-600 mb-1">{item.day}</Text>
      <Text className="text-xs font-medium text-gray-800">{item.hours}h</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-6 border-b border-gray-100">
        <Text className="text-xl font-semibold text-gray-800 mb-2">Suas atividades</Text>
        <Text className="text-gray-600">Acompanhe seu progresso e conquistas</Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Stats Cards */}
        <View className="p-4">
          <FlatList
            data={stats}
            renderItem={renderStat}
            keyExtractor={(item) => item.label}
            numColumns={2}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
          />
        </View>

        {/* Weekly Progress */}
        <View className="px-4 pb-6">
          <Card>
            <View className="flex-row items-center mb-4">
              <Ionicons name="calendar" size={20} color={Colors.success} />
              <Text className="text-lg font-semibold text-gray-800 ml-2">Progresso semanal</Text>
            </View>
            
            <FlatList
              data={weeklyProgress}
              renderItem={renderWeeklyBar}
              keyExtractor={(item) => item.day}
              horizontal
              scrollEnabled={false}
              style={{ marginBottom: 16 }}
            />
            
            <View className="flex-row items-center justify-center">
              <View className="flex-row items-center mr-4">
                <View className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                <Text className="text-sm text-gray-600">Meta diária: 2h</Text>
              </View>
              <View className="flex-row items-center">
                <Ionicons name="trending-up" size={16} color={Colors.success} />
                <Text className="text-sm text-gray-600 ml-1">+15% esta semana</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Tabs */}
        <View className="px-4 pb-6">
          <View className="bg-gray-100 rounded-xl p-1 mb-4">
            <View className="flex-row">
              {renderTabButton('progress', 'Progresso')}
              {renderTabButton('achievements', 'Conquistas')}
              {renderTabButton('activity', 'Atividade')}
            </View>
          </View>

          {/* Tab Content */}
          {activeTab === 'progress' && (
            <View>
              <Text className="font-semibold text-gray-800 mb-4">Cursos em andamento</Text>
              {currentCourses.map((course) => (
                <Card key={course.id} style={{ marginBottom: 16 }}>
                  <View className="flex-row justify-between items-start mb-3">
                    <Text className="font-medium text-gray-800 flex-1">{course.title}</Text>
                    <Badge text={`${course.progress}%`} variant="secondary" size="sm" />
                  </View>
                  <ProgressBar progress={course.progress} style={{ marginBottom: 12 }} />
                  <View className="flex-row justify-between">
                    <Text className="text-sm text-gray-600">
                      {course.completedLessons}/{course.totalLessons} aulas
                    </Text>
                    <Text className="text-sm text-gray-600">
                      Último acesso: {course.lastAccessed}
                    </Text>
                  </View>
                </Card>
              ))}
            </View>
          )}

          {activeTab === 'achievements' && (
            <View>
              <Text className="font-semibold text-gray-800 mb-4">Suas conquistas</Text>
              {achievements.map((achievement) => (
                <Card 
                  key={achievement.id} 
                  style={{ 
                    marginBottom: 16,
                    backgroundColor: achievement.completed ? '#f0fdf4' : Colors.background,
                    borderColor: achievement.completed ? '#bbf7d0' : 'transparent',
                    borderWidth: achievement.completed ? 1 : 0
                  }}
                >
                  <View className="flex-row items-start">
                    <View 
                      className="p-2 rounded-full mr-3"
                      style={{ 
                        backgroundColor: achievement.completed ? '#dcfce7' : Colors.surface 
                      }}
                    >
                      <Ionicons 
                        name={achievement.icon as any} 
                        size={20} 
                        color={achievement.completed ? Colors.success : Colors.textSecondary} 
                      />
                    </View>
                    <View className="flex-1">
                      <View className="flex-row items-center justify-between mb-2">
                        <Text className="font-medium text-gray-800">{achievement.title}</Text>
                        {achievement.completed && (
                          <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                        )}
                      </View>
                      <Text className="text-sm text-gray-600 mb-2">{achievement.description}</Text>
                      {!achievement.completed && (
                        <View>
                          <ProgressBar progress={achievement.progress} height={4} style={{ marginBottom: 4 }} />
                          <Text className="text-xs text-gray-500">{achievement.progress}% concluído</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          )}

          {activeTab === 'activity' && (
            <View>
              <Text className="font-semibold text-gray-800 mb-4">Atividade recente</Text>
              {recentActivity.map((activity) => (
                <Card key={activity.id} style={{ marginBottom: 16 }}>
                  <View className="flex-row items-start">
                    <Ionicons 
                      name={activity.icon as any} 
                      size={20} 
                      color={activity.color} 
                      style={{ marginTop: 2, marginRight: 12 }}
                    />
                    <View className="flex-1">
                      <Text className="font-medium text-gray-800 text-sm">{activity.title}</Text>
                      <Text className="text-xs text-gray-500 mt-1">{activity.time}</Text>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}