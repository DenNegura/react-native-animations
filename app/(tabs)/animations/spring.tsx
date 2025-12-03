import React from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import ReanimatedContainer from "@reanimated/ReanimatedContainer";

export default function SpringScreen() {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const bounce = () => {
    // можно чуть уменьшить и потом пружинкой вернуть к 1
    scale.value = 0.3;
    scale.value = withSpring(1, {
      damping: 10, // Сопротивление движению (затухание) большое значение = нет “отскока”, анимация быстро останавливается. маленькое значение = больше вибрации, больше “bounce”
      stiffness: 120, // Жесткость пружины (сила, с которой она “тянет” к цели). большое значение = движение быстрое, резкое. маленькое значение -= мягкое, вялое движение
      // mass: 1, // больше масса = движение медленнее. меньше масса = быстрее
      // velocity: 10, // Начальная скорость. Позволяет задать “толчок”. Если жест закончился быстрым взмахом, можно передать скорость туда.
      // restSpeedThreshold // Скорость, ниже которой анимация считается “остановившейся”
      // restDisplacementThreshold // Минимальное расстояние до конечной точки, чтобы считать анимацию завершённой
      // overshootClamping: false, // Запрещает пружине “переходить через точку” и отскакивать. true / false 
    });
  };

  return (
    <ReanimatedContainer
      title="withSpring"
      description="анимация - пружина, которая изменяет значение с естественной физикой: ускорение, замедление, пружинность, отскок"
      buttonText="bounce"
      link="https://docs.swmansion.com/react-native-reanimated/docs/animations/withSpring"
      onPress={bounce}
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
    backgroundColor: "#22C55E",
  },
});
