import ReanimatedContainer from "@/components/reanimated/ReanimatedContainer";
import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function DerivedValues() {
   const scale = useSharedValue<number>(1);

  const rotate = useDerivedValue(() => {
    return `${scale.value * 2}rad`;
  });

  const scaleStyles = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const rotateStyles = useAnimatedStyle(() => ({
    transform: [{ rotate: rotate.value }],
  }));

  React.useEffect(() => {
    scale.value = withRepeat(
      withTiming(scale.value * 2, { duration: 1000 }),
      -1,
      true
    );
  }, []);


  return (
    <ReanimatedContainer
      title="createAnimatedComponent"
      description="принимает любой React Native компонент (например, View, Text, ScrollView или кастомный компонент) и возвращает его “анимируемую” версию, способную принимать animated styles и animated props"
      buttonText="Start"
      link="https://docs.swmansion.com/react-native-reanimated/docs/core/createAnimatedComponent"
      onPress={() => {}}
      hideButton
    >
      <View style={styles.container}>
         <Animated.View style={[styles.ball, scaleStyles]} />
      <Animated.View style={[styles.box, rotateStyles]} />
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
    flexDirection: 'row',
  },
  ball: {
    height: 50,
    width: 50,
    backgroundColor: '#b58df1',
    borderRadius: 50,
    marginRight: 80,
  },
  box: {
    height: 100,
    width: 100,
    backgroundColor: '#b58df1',
    borderRadius: 15,
  },
});