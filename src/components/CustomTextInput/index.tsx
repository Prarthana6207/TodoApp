import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { styles } from './styles';

type CustomTextInputProps = TextInputProps;

const CustomTextInput = (props: CustomTextInputProps) => {
  return <TextInput {...props} style={[styles.input, props.style]} />;
};

export default CustomTextInput;
