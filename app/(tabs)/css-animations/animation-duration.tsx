// app/(animations)/animation-pulse.tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { CSSAnimationKeyframes } from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

const slide: CSSAnimationKeyframes = {
  "0%": {
    transform: [{ translateX: -150 }],
  },
  "100%": {
    transform: [{ translateX: 150 }],
  },
};

export default function AnimationPulseScreen() {
  const [isAnimated, setIsAnimated] = React.useState(false);

  return (
    <ReanimatedContainer
      title="animationDuration"
      description="Позволяет указать продолжительность анимации. Значение по умолчанию: 0."
      link="https://docs.swmansion.com/react-native-reanimated/docs/css-animations/animation-duration"
      buttonText="Play"
      onPress={() => setIsAnimated(true)}
    >
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.box,
            isAnimated && {
              animationName: slide,
              animationDuration: "2s",
              animationIterationCount: "infinite",
              animationTimingFunction: "ease-in-out",
              animationDirection: "alternate",
            },
          ]}
        />
      </View>
    </ReanimatedContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  box: {
    height: 120,
    width: 120,
    backgroundColor: "#fa7f7c",
    margin: 32,
    borderRadius: 20,
  },
});
