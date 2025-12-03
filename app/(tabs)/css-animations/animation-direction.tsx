// AnimationDurationScreen.tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { CSSAnimationKeyframes } from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

const grow: CSSAnimationKeyframes = {
  from: { width: 120 },
  to: { width: 240 },
};

export default function AnimationDurationScreen() {
  return (
    <ReanimatedContainer
      title="animationDirection"
      description="свойство, которое определяет направление проигрывания анимации: вперёд, назад или чередуя туда-обратно."
      link="https://docs.swmansion.com/react-native-reanimated/docs/css-animations/animation-direction"
      hideButton
    >
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.box,
            {
              animationName: grow,
              animationDuration: "1s",
              animationIterationCount: "infinite",
              animationTimingFunction: "ease-in-out",
              animationDirection: "alternate",
              // normal - ключевые кадры идут от начала к концу (0% → 100%)
              // reverse - проигрывание идёт наоборот (100% → 0%)
              // alternate - первый цикл: вперёд, второй: назад, третий: вперёд…
              // alternate-reverse - первый цикл: назад, второй: вперёд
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
