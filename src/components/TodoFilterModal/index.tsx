import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { FilterState } from '../../service/enum';
import CustomButton from '../CustomeButton';
import { styles } from './styles';

type TodoFilterModalProps = {
  visible: boolean;
  filters: FilterState;
  onClose: () => void;
  onToggleAll: () => void;
  onToggleActive: () => void;
  onToggleDone: () => void;
  onApply: () => void;
};

const TodoFilterModal = ({
  visible,
  filters,
  onClose,
  onToggleAll,
  onToggleActive,
  onToggleDone,
  onApply,
}: TodoFilterModalProps) => {
  const hasAnyFilterSelected = filters.all || filters.active || filters.done;

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title}>Filter Todos</Text>
          <Pressable style={styles.row} onPress={onToggleAll}>
            <View style={[styles.checkbox, filters.all && styles.checkboxChecked]}>
              {filters.all ? <Text style={styles.checkText}>✓</Text> : null}
            </View>
            <Text style={styles.label}>All</Text>
          </Pressable>
          <Pressable style={styles.row} onPress={onToggleActive}>
            <View style={[styles.checkbox, filters.active && styles.checkboxChecked]}>
              {filters.active ? <Text style={styles.checkText}>✓</Text> : null}
            </View>
            <Text style={styles.label}>Active</Text>
          </Pressable>
          <Pressable style={styles.row} onPress={onToggleDone}>
            <View style={[styles.checkbox, filters.done && styles.checkboxChecked]}>
              {filters.done ? <Text style={styles.checkText}>✓</Text> : null}
            </View>
            <Text style={styles.label}>Done</Text>
          </Pressable>
          <CustomButton
            title="Apply"
            onPress={onApply}
            style={styles.applyButton}
            disabled={!hasAnyFilterSelected}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default TodoFilterModal;
