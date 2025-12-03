import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
} from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

export default function SequenceScreen() {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });

  const runSequence = () => {
    translateY.value = 0;
    opacity.value = 1;

    translateY.value = withSequence(
      withTiming(-100, { duration: 300 }),
      // withTiming(0, { duration: 300 }),
      withTiming(100, { duration: 300 }),
      withTiming(0, { duration: 300 })
    );

    opacity.value = withSequence(
      withTiming(0.2, { duration: 300 }),
      withTiming(1, { duration: 300 }),
      withTiming(0.6, { duration: 300 }),
      withTiming(1, { duration: 300 })
    );
  };

  return (
    <ReanimatedContainer
      title="withSequence"
      description="выполняет несколько анимаций подряд, шаг за шагом, в заданном порядке."
      link="https://docs.swmansion.com/react-native-reanimated/docs/animations/withSequence"
      buttonText="run sequence"
      onPress={runSequence}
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
    backgroundColor: "#A855F7",
  },
});
