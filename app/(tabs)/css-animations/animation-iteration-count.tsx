// AnimationDurationScreen.tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { CSSAnimationKeyframes } from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

const rotate: CSSAnimationKeyframes = {
  from: {
    transform: [{ rotateZ: "0deg" }],
  },
  to: {
    transform: [{ rotateZ: "360deg" }],
  },
};

export default function AnimationDurationScreen() {
  return (
    <ReanimatedContainer
      title="animationIterationCount"
      description="Позволяет повторять анимацию заданное количество раз или запускать её бесконечно. По умолчанию 1."
      link="https://docs.swmansion.com/react-native-reanimated/docs/css-animations/animation-iteration-count"
      hideButton
    >
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.box,
            {
              animationName: rotate,
              animationDuration: "2s",
              animationIterationCount: "infinite",
              // infinity - Анимация будет повторяться вечно. 
              // <number> - Неотрицательное число, определяющее, сколько раз будет повторяться анимация. 
              animationTimingFunction: "ease-in",
            },
          ]}
        />
      </View>
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  box: {
    height: 120,
    width: 120,
    backgroundColor: "#87cce8",
    margin: 64,
  },
});
