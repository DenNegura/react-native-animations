import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDecay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

export default function RepeatScreen() {
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const start = () => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 2000 }),
      -1, // бесконечно
      true
    );
  };

  return (
    <ReanimatedContainer
      title="withRepeat"
      description="повторяет заданную анимацию определённое число раз или бесконечно, с возможностью реверса."
      buttonText="run repeat "
      link="https://docs.swmansion.com/react-native-reanimated/docs/animations/withRepeat"
      onPress={start}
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
    backgroundColor: "#F97316",
  },
});
