import { useState, type ReactNode } from 'react';
import {
  FlatList,
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  UIManager,
  useColorScheme,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { TodoItem } from './TodoItem';
import type { Todo } from './types';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const animateLayout = () => {
  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
};

function TodoCellRenderer({
  children,
  style,
  onLayout,
}: {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  onLayout?: (event: LayoutChangeEvent) => void;
}) {
  return (
    <View collapsable={false} style={style} onLayout={onLayout}>
      {children}
    </View>
  );
}

export function TodoList() {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark
    ? { background: '#111111', text: '#F5F5F5', muted: '#888888', border: '#333333' }
    : { background: '#FFFFFF', text: '#111111', muted: '#666666', border: '#DDDDDD' };

  const [todos, setTodos] = useState<Todo[]>([]);
  const [draft, setDraft] = useState('');

  const addTodo = () => {
    const title = draft.trim();
    if (!title) {
      return;
    }

    animateLayout();
    setTodos((current) => [{ id: Date.now().toString(), title, done: false }, ...current]);
    setDraft('');
  };

  const toggleTodo = (id: string) => {
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
    );
  };

  const deleteTodo = (id: string) => {
    animateLayout();
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Todos</Text>
      <View style={styles.addRow}>
        <TextInput
          testID="todo-input"
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={addTodo}
          placeholder="Add a todo"
          placeholderTextColor={colors.muted}
          returnKeyType="done"
          style={[styles.input, { color: colors.text, borderColor: colors.border }]}
        />
        <Pressable
          testID="todo-add"
          accessibilityRole="button"
          accessibilityLabel="Add todo"
          onPress={addTodo}
          style={styles.addButton}
        >
          <Text style={[styles.addLabel, { color: colors.text }]}>Add</Text>
        </Pressable>
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        CellRendererComponent={TodoCellRenderer}
        removeClippedSubviews={false}
        contentContainerStyle={todos.length === 0 ? styles.emptyList : undefined}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.muted }]}>No todos yet</Text>
        }
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            textColor={colors.text}
            mutedColor={colors.muted}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 16,
  },
  addRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  input: {
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  empty: {
    fontSize: 16,
    textAlign: 'center',
  },
});
