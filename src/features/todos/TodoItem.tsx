import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import type { Todo } from './types';

type TodoItemProps = {
  todo: Todo;
  textColor: string;
  mutedColor: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoItem({ todo, textColor, mutedColor, onToggle, onDelete }: TodoItemProps) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: 280,
      useNativeDriver: true,
    }).start();
  }, [progress, todo.id]);

  const handleDelete = () => {
    Animated.timing(progress, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        onDelete(todo.id);
      }
    });
  };

  return (
    <Animated.View
      collapsable={false}
      style={[
        styles.row,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [-12, 0],
              }),
            },
          ],
        },
      ]}
    >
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
        onPress={handleDelete}
        hitSlop={8}
      >
        <Text style={[styles.delete, { color: mutedColor }]}>Delete</Text>
      </Pressable>
    </Animated.View>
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
