import React from 'react';
import { TextInput, View, Text, TextInputProps, ViewStyle } from 'react-native';
import { Colors, BorderRadius } from '../constants/colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export function Input({ label, error, containerStyle, style, ...props }: InputProps) {
  return (
    <View style={containerStyle}>
      {label && (
        <Text style={{
          fontSize: 14,
          fontWeight: '500',
          color: Colors.text,
          marginBottom: 8,
        }}>
          {label}
        </Text>
      )}
      <TextInput
        style={[
          {
            borderWidth: 1,
            borderColor: error ? Colors.error : Colors.border,
            borderRadius: BorderRadius.md,
            paddingHorizontal: 12,
            paddingVertical: 12,
            fontSize: 16,
            backgroundColor: Colors.background,
            color: Colors.text,
          },
          style,
        ]}
        placeholderTextColor={Colors.textSecondary}
        {...props}
      />
      {error && (
        <Text style={{
          fontSize: 12,
          color: Colors.error,
          marginTop: 4,
        }}>
          {error}
        </Text>
      )}
    </View>
  );
}