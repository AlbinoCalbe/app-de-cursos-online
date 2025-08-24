import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { Colors, BorderRadius } from '../constants/colors';

interface BadgeProps {
  text: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Badge({
  text,
  variant = 'primary',
  size = 'md',
  style,
  textStyle
}: BadgeProps) {
  const getVariantStyles = () => {
    const variants = {
      primary: { backgroundColor: Colors.primary, color: 'white' },
      secondary: { backgroundColor: Colors.surface, color: Colors.text },
      success: { backgroundColor: Colors.success, color: 'white' },
      warning: { backgroundColor: Colors.warning, color: 'white' },
      error: { backgroundColor: Colors.error, color: 'white' },
    };
    return variants[variant];
  };

  const getSizeStyles = () => {
    const sizes = {
      sm: { paddingHorizontal: 6, paddingVertical: 2, fontSize: 10 },
      md: { paddingHorizontal: 8, paddingVertical: 4, fontSize: 12 },
    };
    return sizes[size];
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <View
      style={[
        {
          backgroundColor: variantStyles.backgroundColor,
          borderRadius: BorderRadius.sm,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          paddingVertical: sizeStyles.paddingVertical,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <Text
        style={[
          {
            color: variantStyles.color,
            fontSize: sizeStyles.fontSize,
            fontWeight: '600',
          },
          textStyle,
        ]}
      >
        {text}
      </Text>
    </View>
  );
}