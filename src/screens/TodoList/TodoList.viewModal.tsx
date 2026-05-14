import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../redux/store';
import { todoListThunk } from '../../redux/TodoListSlice/todoListThunk';
import { updateTodoThunk } from '../../redux/updateTodoSlice/updateTodoThunk';
import { deleteTodoThunk } from '../../redux/deleteTodoSlice/deleteTodoThunk';
import {
  selectTodoList,
  selectTodoListError,
  selectTodoListLoading,
} from '../../redux/TodoListSlice/todoListSelector';
import { getItem, setItem } from '../../storage/mmkv';
import {
  DEFAULT_FILTERS,
  PAGE_SIZE,
  STORAGE_KEYS,
  SortMode,
  FilterState,
  parseSortMode,
} from '../../service/enum';
import type { TodoItem, TodoSection, TodoListNavigationProp } from './@types';

/* Pure helpers kept outside the hook so references stay stable and memoized lists don’t churn. */

function getCompletedValue(item: TodoItem): boolean {
  return !!item.completed;
}

function parseDate(value?: string): Date | null {
  if (!value && value !== '0') {
    return null;
  }

  const numericValue = Number(value);
  if (!Number.isNaN(numericValue)) {
    const milliseconds =
      numericValue < 1e12 ? numericValue * 1000 : numericValue;
    const unixDate = new Date(milliseconds);
    return Number.isNaN(unixDate.getTime()) ? null : unixDate;
  }

  const isoDate = new Date(value);
  return Number.isNaN(isoDate.getTime()) ? null : isoDate;
}

function formatDateLabel(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatTimeLabel(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/** Calendar date as YYYY-MM-DD for stable grouping keys (sections), independent of locale. */
function getDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getNumericId(item: TodoItem): number {
  const parsed = Number(item.id);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function getTaskLabel(item: TodoItem): string {
  return item.title || item.name || 'Untitled task';
}

function getTaskTime(item: TodoItem, index: number): string {
  const createdDate = parseDate(item.created_at);
  return createdDate ? formatTimeLabel(createdDate) : `${index + 8}:00 am`;
}

const loadFilters = (): FilterState => {
  try {
    const parsed = JSON.parse(
      getItem(STORAGE_KEYS.filters) ?? '{}',
    ) as FilterState;
    if (
      typeof parsed.all === 'boolean' &&
      typeof parsed.active === 'boolean' &&
      typeof parsed.done === 'boolean'
    ) {
      return parsed;
    }
  } catch {}
  return DEFAULT_FILTERS;
};

export const useTodoListViewModal = () => {
  const navigation = useNavigation<TodoListNavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const todos = useSelector(selectTodoList);
  const loading = useSelector(selectTodoListLoading);
  const error = useSelector(selectTodoListError);
  const [isActionModalVisible, setIsActionModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<TodoItem | null>(null);
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>(
    () => parseSortMode(getItem(STORAGE_KEYS.sortMode)) ?? SortMode.MostRecent,
  );
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState<FilterState>(() => loadFilters());
  const [draftFilters, setDraftFilters] = useState<FilterState>(() =>
    loadFilters(),
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const fetchTodos = useCallback(() => {
    dispatch(todoListThunk());
  }, [dispatch]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  useEffect(() => {
    setItem(STORAGE_KEYS.sortMode, sortMode);
    setItem(STORAGE_KEYS.filters, JSON.stringify(filters));
  }, [sortMode, filters]);

  const onPressAddTask = useCallback(() => {
    navigation.navigate({ name: 'addTask', params: {} });
  }, [navigation]);

  const onToggleCompleted = useCallback(
    async (item: TodoItem) => {
      // Toggle completion, stamp update time, then refresh list on success.
      const nextCompleted = !getCompletedValue(item);
      const updatedAt = Math.floor(Date.now() / 1000);
      await dispatch(
        updateTodoThunk({
          id: item.id,
          todo: {
            ...item,
            completed: nextCompleted,
            updated_at: updatedAt,
          },
          successCb: fetchTodos,
        }),
      );
    },
    [dispatch, fetchTodos],
  );

  const onOpenDeleteModal = useCallback((item: TodoItem) => {
    setSelectedTodo(item);
    setSelectedTodoId(item.id);
    setIsDeleteModalVisible(true);
  }, []);

  const onOpenActionModal = useCallback((item: TodoItem) => {
    setSelectedTodo(item);
    setSelectedTodoId(item.id);
    setIsActionModalVisible(true);
  }, []);

  const onCloseActionModal = useCallback(() => {
    setIsActionModalVisible(false);
  }, []);

  const onSelectEditTodo = useCallback(() => {
    if (!selectedTodo) {
      setIsActionModalVisible(false);
      return;
    }
    setIsActionModalVisible(false);
    navigation.navigate({ name: 'addTask', params: { todo: selectedTodo } });
  }, [navigation, selectedTodo]);

  const onSelectDeleteTodo = useCallback(() => {
    setIsActionModalVisible(false);
    setIsDeleteModalVisible(true);
  }, []);

  const onCloseDeleteModal = useCallback(() => {
    setSelectedTodo(null);
    setSelectedTodoId(null);
    setIsDeleteModalVisible(false);
    setIsActionModalVisible(false);
  }, []);

  const onConfirmDeleteTodo = useCallback(async () => {
    if (!selectedTodoId) {
      onCloseDeleteModal();
      return;
    }

    await dispatch(
      deleteTodoThunk({ id: selectedTodoId, successCb: fetchTodos }),
    );
    onCloseDeleteModal();
  }, [dispatch, fetchTodos, onCloseDeleteModal, selectedTodoId]);

  const onOpenFilterModal = useCallback(() => {
    setDraftFilters(filters);
    setIsFilterModalVisible(true);
  }, [filters]);
  const onCloseFilterModal = useCallback(
    () => setIsFilterModalVisible(false),
    [],
  );

  const onToggleAllFilter = useCallback(() => {
    // all selected -> clear all, otherwise select all.
    setDraftFilters(prev => {
      const areAllSelected = prev.all && prev.active && prev.done;
      if (areAllSelected) {
        return { all: false, active: false, done: false };
      }
      return {
        all: true,
        active: true,
        done: true,
      };
    });
  }, []);

  const onToggleActiveFilter = useCallback(() => {
    setDraftFilters(prev => {
      const nextActive = !prev.active;
      const nextDone = prev.done;
      return {
        all: nextActive && nextDone,
        active: nextActive,
        done: nextDone,
      };
    });
  }, []);

  const onToggleDoneFilter = useCallback(() => {
    setDraftFilters(prev => {
      const nextActive = prev.active;
      const nextDone = !prev.done;
      return {
        all: nextActive && nextDone,
        active: nextActive,
        done: nextDone,
      };
    });
  }, []);

  const onApplyFilter = useCallback(() => {
    if (!draftFilters.all && !draftFilters.active && !draftFilters.done) {
      return;
    }
    setFilters(draftFilters);
    setIsFilterModalVisible(false);
  }, [draftFilters]);

  const filteredTodos = useMemo(() => {
    // when nothing is selected, we still show all todos.
    if (filters.all || (!filters.active && !filters.done)) {
      return todos;
    }

    return todos.filter(item => {
      const completed = getCompletedValue(item);
      if (filters.active && !completed) {
        return true;
      }
      if (filters.done && completed) {
        return true;
      }
      return false;
    });
  }, [filters, todos]);

  const sortedTodos = useMemo(() => {
    return [...filteredTodos].sort((a, b) => {
      if (sortMode === SortMode.Id) {
        return getNumericId(a) - getNumericId(b);
      }

      const dateA = parseDate(a.created_at);
      const dateB = parseDate(b.created_at);
      if (!dateA || !dateB) {
        return getNumericId(b) - getNumericId(a);
      }
      const timeDiff = dateB.getTime() - dateA.getTime();
      if (timeDiff !== 0) {
        return timeDiff;
      }
      return getNumericId(b) - getNumericId(a);
    });
  }, [sortMode, filteredTodos]);

  const sortedTodosLengthRef = useRef(0);
  sortedTodosLengthRef.current = sortedTodos.length;

  const [paginationLoading, setPaginationLoading] = useState(false);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [sortMode, filters, todos.length]);

  const paginatedTodos = useMemo(() => {
    return sortedTodos.slice(0, visibleCount);
  }, [sortedTodos, visibleCount]);

  const sections = useMemo(() => {
    // Group currently visible todos by date for SectionList rendering.
    const grouped = paginatedTodos.reduce<Record<string, TodoSection>>(
      (acc, item) => {
        const createdDate = parseDate(item.created_at);
        const baseDate = createdDate || new Date();
        const key = getDateKey(baseDate);

        if (!acc[key]) {
          acc[key] = {
            title: key,
            dateLabel: formatDateLabel(baseDate),
            data: [],
          };
        }

        acc[key].data.push(item);
        return acc;
      },
      {},
    );

    return Object.values(grouped);
  }, [paginatedTodos]);

  const hasMore = paginationLoading || visibleCount < sortedTodos.length;

  const onLoadMore = useCallback(() => {
    if (paginationLoading || visibleCount >= sortedTodos.length) return;

    setPaginationLoading(true);
    const timer = setTimeout(() => {
      setVisibleCount(prev => {
        const len = sortedTodosLengthRef.current;
        if (prev >= len) {
          setPaginationLoading(false);
          return prev;
        }
        setPaginationLoading(false);
        return prev + PAGE_SIZE;
      });
    }, 2000); // 2 second delay for pagination loader

    return () => clearTimeout(timer);
  }, [paginationLoading, visibleCount, sortedTodos.length]);

  const onToggleSortMode = useCallback(() => {
    setSortMode(prev =>
      prev === SortMode.MostRecent ? SortMode.Id : SortMode.MostRecent,
    );
  }, []);

  // Label should reflect the mode that will be applied on tap.
  const sortLabel = useMemo(
    () => (sortMode === SortMode.MostRecent ? 'ID' : 'Most Recent'),
    [sortMode],
  );
  const isFilterApplied = useMemo(
    () => filters.all || filters.active || filters.done,
    [filters],
  );

  // Match stats to what is currently on screen (pagination), not the full list.
  const totalTodoCount = paginatedTodos.length;
  const completedTodoCount = useMemo(() => {
    return paginatedTodos.reduce(
      (count, item) => (getCompletedValue(item) ? count + 1 : count),
      0,
    );
  }, [paginatedTodos]);

  return {
    sections,
    loading,
    error,
    fetchTodos,
    onPressAddTask,
    onToggleCompleted,
    isActionModalVisible,
    onOpenActionModal,
    onCloseActionModal,
    onSelectEditTodo,
    onSelectDeleteTodo,
    isDeleteModalVisible,
    onOpenDeleteModal,
    onCloseDeleteModal,
    onConfirmDeleteTodo,
    sortLabel,
    onToggleSortMode,
    filters: draftFilters,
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
    isCompleted: getCompletedValue,
    getTaskLabel,
    getTaskTime,
    paginationLoading,
  };
};
