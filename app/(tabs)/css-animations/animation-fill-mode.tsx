// app/(animations)/animation-pulse.tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { CSSAnimationKeyframes } from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

const pulse: CSSAnimationKeyframes = {
  from: {
    transform: [{ scale: 0.8 }, { rotateZ: '-15deg' }],
  },
  to: {
    transform: [{ scale: 1.2 }, { rotateZ: '15deg' }],
  },
};

export default function AnimationPulseScreen() {
  return (
    <ReanimatedContainer
      title="animationDuration"
      description="Позволяет указать продолжительность анимации. Значение по умолчанию: 0."
      link="https://docs.swmansion.com/react-native-reanimated/docs/css-animations/animation-duration"
      hideButton
    >
      <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            animationName: pulse,
            animationDuration: '1s',
            animationTimingFunction: 'ease-in-out',
            animationFillMode: 'forwards',
            // none - После завершения анимации стили, рассчитанные на основе ключевых кадров, отбрасываются. 
            // forwards - Сохраняет последний ключевой кадр анимации. 
            // backwards - Сохраняет первый ключевой кадр анимации.
            // both - Стили, вычисленные на основе первого и последнего ключевых кадров, сохраняются.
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
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  box: {
    height: 120,
    width: 120,
    backgroundColor: '#fa7f7c',
    margin: 64,
  },
});