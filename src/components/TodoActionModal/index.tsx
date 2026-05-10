import React from 'react';
import { Image, Modal, Pressable, Text, View } from 'react-native';
import images from '../../assets';
import { styles } from './styles';

type TodoActionModalProps = {
  visible: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
};

const TodoActionModal = ({ visible, onEdit, onDelete, onClose }: TodoActionModalProps) => {
  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modalCard} onPress={() => {}}>
          <Pressable style={styles.actionRow} onPress={onEdit}>
            <Image source={images.editIcon} style={styles.editIcon} />
            <Text style={styles.actionText}>Edit</Text>
          </Pressable>
          <View style={styles.divider} />
          <Pressable style={styles.actionRow} onPress={onDelete}>
            <Image source={images.delete} style={styles.deleteIcon} />
            <Text style={[styles.actionText, styles.deleteText]}>Delete</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default TodoActionModal;
