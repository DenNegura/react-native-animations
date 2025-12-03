import React from "react";
import { Easing, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

export default function TimingScreen() {
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const toggle = () => {
    const toValue = opacity.value === 1 ? 0 : 1;
    opacity.value = withTiming(
      toValue,
      {
        duration: 600,
      },
      (finished) => {
        if (finished) {
          console.log("ANIMATION FINISHED!");
        }
      }
    );
  };

  return (
    <ReanimatedContainer
      title="withTiming"
      description="анимация, которая плавно изменяет значение от текущего числа к целевому за заданное время с указанной кривой ускорения (easing)."
      link="https://docs.swmansion.com/react-native-reanimated/docs/animations/withTiming"
      buttonText="toggle fade"
      onPress={toggle}
    >
      <Animated.View style={[styles.box, animatedStyle]} />
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: "#6366F1",
  },
});
