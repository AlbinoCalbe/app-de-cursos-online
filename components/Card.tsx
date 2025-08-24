import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Colors, BorderRadius } from '../constants/colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
}

export function Card({ children, style, padding = 16 }: CardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: Colors.background,
          borderRadius: BorderRadius.lg,
          padding,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.1,
          shadowRadius: 3.84,
          elevation: 5,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}