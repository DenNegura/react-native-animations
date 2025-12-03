import React, { useState } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  interpolateColor,
} from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

export default function InterpolateScreen() {
  const progress = useSharedValue(0);
  const [toggled, setToggled] = useState(false);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(progress.value, [0, 1], [1, 1.4]);
    const borderRadius = interpolate(progress.value, [0, 1], [10, 40]);
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      ["#3B82F6", "#EF4444"] // blue -> red
    );

    return {
      transform: [{ scale }],
      borderRadius,
      backgroundColor,
    };
  });

  const animate = () => {
    const toValue = toggled ? 0 : 1;
    progress.value = withTiming(toValue, {
      duration: 800,
    });
    setToggled((p) => !p);
  };

  return (
    <ReanimatedContainer
      title="interpolate / interpolateColor"
      description="Одно значение управляет scale, скруглением и цветом. Часто с scroll/gesture."
      buttonText="animate"
      onPress={animate}
    >
      <Animated.View style={[styles.box, animatedStyle]} />
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 80,
    height: 80,
  },
});
