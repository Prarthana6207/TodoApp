import React from 'react';
import { ActivityIndicator, Pressable, Text, ViewStyle } from 'react-native';
import { styles } from './styles';

type CustomButtonProps = {
  title: string;
  loading?: boolean;
  disabled?: boolean;
  onPress: () => void;
  style?: ViewStyle;
};

const CustomButton = ({ title, loading = false, disabled = false, onPress, style }: CustomButtonProps) => {
  const isInactive = loading || disabled;
  return (
    <Pressable
      style={[styles.button, style, isInactive && styles.buttonDisabled]}
      onPress={onPress}
      disabled={isInactive}>
      {loading ? <ActivityIndicator color="#04171A" /> : <Text style={styles.buttonText}>{title}</Text>}
    </Pressable>
  );
};

export default CustomButton;
