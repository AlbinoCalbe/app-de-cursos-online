import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Colors } from '../constants/colors';

interface ProgressBarProps {
  progress: number; // 0-100
  height?: number;
  backgroundColor?: string;
  progressColor?: string;
  style?: ViewStyle;
}

export function ProgressBar({
  progress,
  height = 8,
  backgroundColor = Colors.surface,
  progressColor = Colors.primary,
  style
}: ProgressBarProps) {
  return (
    <View
      style={[
        {
          height,
          backgroundColor,
          borderRadius: height / 2,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <View
        style={{
          height: '100%',
          width: `${Math.min(Math.max(progress, 0), 100)}%`,
          backgroundColor: progressColor,
          borderRadius: height / 2,
        }}
      />
    </View>
  );
}