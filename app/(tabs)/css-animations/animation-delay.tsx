// AnimationDurationScreen.tsx
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { CSSAnimationKeyframes } from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

const COLORS = ["#fa7f7c", "#b58df1", "#ffe780", "#82cab2", "#87cce8"];

const rotate: CSSAnimationKeyframes = {
  "0%": {
    transform: [{ rotateY: "0deg" }],
  },
  "100%": {
    transform: [{ rotateY: "180deg" }],
  },
};

export default function AnimationDurationScreen() {
  const [isAnimated, setIsAnimated] = React.useState(false);

  useEffect(() => {
    if (!isAnimated) {
        setIsAnimated(true);
    }
  }, [isAnimated])

  return (
    <ReanimatedContainer
      title="animationDelay"
      description="Позволяет указать время ожидания перед началом анимации. Значение по умолчанию: 0."
      link="https://docs.swmansion.com/react-native-reanimated/docs/css-animations/animation-delay"
      buttonText="Start"
      onPress={() => setIsAnimated(false)}
    >
      <View style={styles.container}>
        <View style={styles.row}>
          {COLORS.map((color, id) => (
            <Animated.View
              key={color}
              style={[
                styles.box,
                isAnimated && {
                  backgroundColor: color,
                  animationName: rotate,
                  animationDuration: 500,
                  animationTimingFunction: "ease",
                  animationDelay: 100 * id + 200,
                },
              ]}
            />
          ))}
        </View>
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
  row: {
    flexDirection: "row",
    gap: 16,
  },
  box: {
    width: 100,
    height: 100,
    marginVertical: 64,
  },
});
