// app/(animations)/animation-pulse.tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { CSSAnimationKeyframes } from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

const pulse: CSSAnimationKeyframes = {
  "0%": {
    transform: [{ scale: 0.8 }, { rotateZ: "-15deg" }],
  },
  "100%": {
    transform: [{ scale: 1.2 }, { rotateZ: "15deg" }],
  },
};

export default function AnimationPulseScreen() {
  return (
    <ReanimatedContainer
      title="AnumationName"
      description="Позволяет указать ключевые кадры для анимации. "
      buttonText="Play"
      onPress={() => {}}
      hideButton
    >
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.box,
            {
              animationName: pulse,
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
