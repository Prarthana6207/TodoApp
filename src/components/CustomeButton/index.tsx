import React from 'react';
import { ActivityIndicator, Pressable, Text, ViewStyle } from 'react-native';
import { styles } from './styles';

type CustomButtonProps = {
  title: string;
  loading?: boolean;
  onPress: () => void;
  style?: ViewStyle;
};

const CustomButton = ({ title, loading = false, onPress, style }: CustomButtonProps) => {
  return (
    <Pressable
      style={[styles.button, style, loading && styles.buttonDisabled]}
      onPress={onPress}
      disabled={loading}>
      {loading ? <ActivityIndicator color="#04171A" /> : <Text style={styles.buttonText}>{title}</Text>}
    </Pressable>
  );
};

export default CustomButton;
