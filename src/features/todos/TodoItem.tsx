import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Todo } from './types';

type TodoItemProps = {
  todo: Todo;
  textColor: string;
  mutedColor: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoItem({ todo, textColor, mutedColor, onToggle, onDelete }: TodoItemProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ checked: todo.done }}
        onPress={() => onToggle(todo.id)}
        style={styles.titlePressable}
      >
        <Text style={[styles.title, { color: textColor }, todo.done && styles.titleDone]}>
          {todo.title}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Delete ${todo.title}`}
        onPress={() => onDelete(todo.id)}
        hitSlop={8}
      >
        <Text style={[styles.delete, { color: mutedColor }]}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
  },
  titlePressable: {
    flex: 1,
  },
  title: {
    fontSize: 16,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  delete: {
    fontSize: 14,
  },
});
