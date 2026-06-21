import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import React, { useState } from "react";
import StyledText from "./StyledText";
import { useMMKVObject } from "react-native-mmkv";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const OnboardingRegister = ({ setStep }) => {
  const [userInfo, setUserInfo] = useMMKVObject("userInfo");
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    lastName: "",
  });

  const validate = () => {
    const newErrors = {
      name: "",
      lastName: "",
    };

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    setErrors(newErrors);

    return Object.values(newErrors).every((error) => error === "");
  };

  const handleChange = (name, value) => {
    setFormData((prevState) => ({ ...prevState, [name]: value }));
    setErrors((prevState) => ({ ...prevState, [name]: "" }));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setUserInfo(formData);
    setStep(4);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          backgroundColor: "#ffffff",
        }}
        enableOnAndroid={true}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 bg-white px-8 justify-center gap-4">
          <Text className="text-4xl font-medium ">Add your info</Text>
          <View className="gap-2">
            <StyledText className="mb-1">Name</StyledText>
            <TextInput
              value={formData.name}
              onChangeText={(text) => handleChange("name", text)}
              placeholder="Enter your name"
              placeholderTextColor="#aaaaaa"
              className="border border-zinc-300 pl-3 text-black rounded-lg"
            />
            {errors.name ? (
              <Text className="text-red-500">{errors.name}</Text>
            ) : null}
          </View>

          <View className="gap-2">
            <StyledText className="mb-1">Last Name</StyledText>
            <TextInput
              value={formData.lastName}
              onChangeText={(text) => handleChange("lastName", text)}
              placeholder="Enter your last name"
              placeholderTextColor="#aaaaaa"
              className="border border-zinc-300 pl-3 text-black rounded-lg"
            />
            {errors.lastName ? (
              <Text className="text-red-500">{errors.lastName}</Text>
            ) : null}
          </View>

          <TouchableOpacity
            onPress={handleSubmit}
            className="bg-[#1a1f6b] py-6 rounded-2xl"
          >
            <Text className="text-center text-white text-xl">Save</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </TouchableWithoutFeedback>
  );
};

export default OnboardingRegister;
