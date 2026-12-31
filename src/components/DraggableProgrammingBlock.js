import React, { useRef, useState } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';

export default function DraggableProgrammingBlock({
  block,
  onDrop,
  disabled = false,
  compact = false,
  number,
  workspaceRef,
  active = false,
}) {
  const pan = useRef(new Animated.ValueXY()).current;
  const [dragging, setDragging] = useState(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: (_, gesture) =>
        !disabled && (Math.abs(gesture.dx) > 4 || Math.abs(gesture.dy) > 4),
      onPanResponderGrant: () => {
        setDragging(true);
        pan.setOffset({
          x: pan.x._value,
          y: pan.y._value,
        });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false },
      ),
      onPanResponderRelease: (_, gesture) => {
        pan.flattenOffset();
        setDragging(false);

        if (workspaceRef?.current) {
          workspaceRef.current.measureInWindow((workspaceX, workspaceY, width, height) => {
            const endX = gesture.moveX;
            const endY = gesture.moveY;
            const inside =
              endX >= workspaceX &&
              endX <= workspaceX + width &&
              endY >= workspaceY &&
              endY <= workspaceY + height;

            if (inside) {
              onDrop?.({
                blockId: block.id,
                x: endX - workspaceX,
                y: endY - workspaceY,
              });
            }
          });
        }

        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
      onPanResponderTerminate: () => {
        setDragging(false);
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
    }),
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.block,
        { backgroundColor: block.color },
        compact && styles.compact,
        dragging && styles.dragging,
        active && styles.active,
        {
          transform: [
            { translateX: pan.x },
            { translateY: pan.y },
          ],
        },
      ]}
    >
      {number ? (
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{number}</Text>
        </View>
      ) : null}
      <Text style={styles.icon}>{block.icon}</Text>
      <Text style={[styles.label, compact && styles.compactLabel]} numberOfLines={2}>
        {block.label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  block: {
    width: 108,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderRadius: 16,
  },
  compact: {
    width: 92,
    height: 96,
  },
  dragging: {
    elevation: 12,
    opacity: 0.92,
    zIndex: 100,
  },
  active: {
    borderColor: '#FFD166',
    borderWidth: 5,
  },
  numberBadge: {
    position: 'absolute',
    left: 7,
    top: 5,
  },
  numberText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  icon: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 4,
    textAlign: 'center',
  },
  compactLabel: {
    fontSize: 10,
  },
});
