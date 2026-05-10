import React, { memo, useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  SectionList,
  Text,
  View,
  type SectionListRenderItemInfo,
} from 'react-native';
import type { TodoItem, TodoSection } from './@types';
import { useTodoListViewModal } from './TodoList.viewModal';
import { styles } from './styles';
import images from '../../assets';
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal';
import TodoFilterModal from '../../components/TodoFilterModal';
import TodoActionModal from '../../components/TodoActionModal';

type TodoListRowProps = {
  item: TodoItem;
  completed: boolean;
  taskLabel: string;
  taskTime: string;
  onToggleCompleted: (todo: TodoItem) => void | Promise<void>;
  onOpenActionModal: (todo: TodoItem) => void;
};

const TodoListRow = memo(function TodoListRow({
  item,
  completed,
  taskLabel,
  taskTime,
  onToggleCompleted,
  onOpenActionModal,
}: TodoListRowProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Pressable
          onPress={() => {
            onToggleCompleted(item);
          }}
          style={[styles.checkbox, completed && styles.checkboxChecked]}>
          {completed ? <Image source={images.tick} style={styles.checkmark} /> : null}
        </Pressable>

        <Text style={[styles.title, completed && styles.completedTitle]}>{taskLabel}</Text>
        <Text style={styles.timeText}>{taskTime}</Text>
        <Pressable onPress={() => onOpenActionModal(item)} style={styles.row}>
          <Image source={images.threeDot} style={styles.threeDotIcon} />
        </Pressable>
      </View>
    </View>
  );
});

type TodoListSectionBodyProps = {
  sections: TodoSection[];
  hasMore: boolean;
  sortLabel: string;
  isFilterApplied: boolean;
  onOpenFilterModal: () => void;
  onToggleSortMode: () => void;
  onLoadMore: () => void;
  onToggleCompleted: (item: TodoItem) => void | Promise<void>;
  onOpenActionModal: (item: TodoItem) => void;
  isCompleted: (item: TodoItem) => boolean;
  getTaskLabel: (item: TodoItem) => string;
  getTaskTime: (item: TodoItem, index: number) => string;
};

const TodoListSectionBody = memo(function TodoListSectionBody({
  sections,
  hasMore,
  sortLabel,
  isFilterApplied,
  onOpenFilterModal,
  onToggleSortMode,
  onLoadMore,
  onToggleCompleted,
  onOpenActionModal,
  isCompleted,
  getTaskLabel,
  getTaskTime,
}: TodoListSectionBodyProps) {
  const keyExtractor = useCallback((item: TodoItem) => item.id, []);

  const renderSectionHeader = useCallback((info: { section: TodoSection }) => {
    const { dateLabel } = info.section;
    return (
      <View style={styles.sectionHeaderContainer}>
        <Text style={styles.sectionTitle}>{dateLabel}</Text>
      </View>
    );
  }, []);

  const renderItem = useCallback(
    ({ item, index }: SectionListRenderItemInfo<TodoItem>) => (
      <TodoListRow
        item={item}
        completed={isCompleted(item)}
        taskLabel={getTaskLabel(item)}
        taskTime={getTaskTime(item, index)}
        onToggleCompleted={onToggleCompleted}
        onOpenActionModal={onOpenActionModal}
      />
    ),
    [getTaskLabel, getTaskTime, isCompleted, onOpenActionModal, onToggleCompleted],
  );

  const listFooter = useMemo(
    () =>
      hasMore ? (
        <View style={styles.paginationLoader}>
          <ActivityIndicator size="small" color="#22C7BE" />
        </View>
      ) : null,
    [hasMore],
  );

  return (
    <View style={styles.listWrapper}>
      <View style={styles.floatingHeaderActions}>
        <Pressable style={styles.filterAction} onPress={onOpenFilterModal}>
          {isFilterApplied ? <View style={styles.filterDot} /> : null}
          <Image source={images.filterIcon} style={styles.filterIcon} />
        </Pressable>
        <Pressable style={styles.sortAction} onPress={onToggleSortMode}>
          <Image source={images.sortIcon} style={styles.sortIcon} />
          <Text style={styles.sortText}>{sortLabel}</Text>
        </Pressable>
      </View>

      <SectionList<TodoItem, TodoSection>
        sections={sections}
        stickySectionHeadersEnabled
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContainer}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.3}
        ListFooterComponent={listFooter}
        renderSectionHeader={renderSectionHeader}
        renderItem={renderItem}
        removeClippedSubviews
      />
    </View>
  );
});

const TodoList = () => {
  const {
    sections,
    loading,
    error,
    onPressAddTask,
    onToggleCompleted,
    isActionModalVisible,
    onOpenActionModal,
    onCloseActionModal,
    onSelectEditTodo,
    onSelectDeleteTodo,
    isDeleteModalVisible,
    onCloseDeleteModal,
    onConfirmDeleteTodo,
    sortLabel,
    onToggleSortMode,
    filters,
    isFilterModalVisible,
    onOpenFilterModal,
    onCloseFilterModal,
    onToggleAllFilter,
    onToggleActiveFilter,
    onToggleDoneFilter,
    onApplyFilter,
    isFilterApplied,
    hasMore,
    onLoadMore,
    totalTodoCount,
    completedTodoCount,
    isCompleted,
    getTaskLabel,
    getTaskTime,
  } = useTodoListViewModal();

  const statusContent = useMemo(() => {
    if (loading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#22C7BE" />
          <Text style={styles.infoText}>Loading todos...</Text>
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }
    if (sections.length === 0) {
      return (
        <View style={styles.centered}>
          <Text style={styles.infoText}>No todos found.</Text>
        </View>
      );
    }
    return null;
  }, [loading, error, sections.length]);

  const listContent = useMemo(
    () =>
      !loading && !error && sections.length > 0 ? (
        <TodoListSectionBody
          sections={sections}
          hasMore={hasMore}
          sortLabel={sortLabel}
          isFilterApplied={isFilterApplied}
          onOpenFilterModal={onOpenFilterModal}
          onToggleSortMode={onToggleSortMode}
          onLoadMore={onLoadMore}
          onToggleCompleted={onToggleCompleted}
          onOpenActionModal={onOpenActionModal}
          isCompleted={isCompleted}
          getTaskLabel={getTaskLabel}
          getTaskTime={getTaskTime}
        />
      ) : null,
    [
      sections,
      loading,
      error,
      hasMore,
      sortLabel,
      isFilterApplied,
      onOpenFilterModal,
      onToggleSortMode,
      onLoadMore,
      onToggleCompleted,
      onOpenActionModal,
      isCompleted,
      getTaskLabel,
      getTaskTime,
    ],
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Todo List</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total</Text>
            <Text style={styles.statValue}>{totalTodoCount}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Completed</Text>
            <Text style={styles.statValue}>{completedTodoCount}</Text>
          </View>
        </View>
        {statusContent ?? listContent}

        <Pressable style={styles.addButton} onPress={onPressAddTask}>
          <Image source={images.plus} style={styles.addButtonIcon} />
        </Pressable>
      </View>
      <ConfirmDeleteModal
        visible={isDeleteModalVisible}
        onCancel={onCloseDeleteModal}
        onConfirm={onConfirmDeleteTodo}
      />
      <TodoActionModal
        visible={isActionModalVisible}
        onEdit={onSelectEditTodo}
        onDelete={onSelectDeleteTodo}
        onClose={onCloseActionModal}
      />
      <TodoFilterModal
        visible={isFilterModalVisible}
        filters={filters}
        onClose={onCloseFilterModal}
        onToggleAll={onToggleAllFilter}
        onToggleActive={onToggleActiveFilter}
        onToggleDone={onToggleDoneFilter}
        onApply={onApplyFilter}
      />
    </View>
  );
};

export default memo(TodoList);
