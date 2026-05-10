import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomeButton';
import { useAddTaskViewModal } from './AddTask.viewModal';
import images from '../../assets';
import { styles } from './styles';

const AddTask = () => {
  const { title, setTitle, loading, pageTitle, actionButtonTitle, onAddTodo, onPressBack } = useAddTaskViewModal();

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={onPressBack}>
          <Image source={images.backIcon} style={styles.backIcon} />
        </Pressable>
        <Text style={styles.headerTitle}>{pageTitle}</Text>
        <View style={styles.headerRightSpace} />
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Todo Title</Text>
        <CustomTextInput
          placeholder="Enter todo title"
          placeholderTextColor="#7F8697"
          value={title}
          onChangeText={setTitle}
          editable={!loading}
        />

        <CustomButton
          title={actionButtonTitle}
          loading={loading}
          onPress={onAddTodo}
          style={styles.addButton}
        />
      </View>
    </View>
  );
};

export default AddTask;