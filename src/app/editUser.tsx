import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useMMKVObject } from "react-native-mmkv";
import { useRouter } from "expo-router";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Ionicons } from "@expo/vector-icons";

const EditUser = () => {
  const router = useRouter();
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
    Alert.alert("User info updated");
    router.back();
  };

  useEffect(() => {
    userInfo.name && setFormData(userInfo);
  }, []);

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
          <TouchableOpacity
            className="absolute top-9 left-0 p-2"
            onPress={() => router.back()}
            accessibilityLabel="Back"
          >
            <Ionicons name="arrow-back" size={36} color="#000000" />
          </TouchableOpacity>

          <Text className="text-4xl font-medium ">Edit your info</Text>
          <View className="gap-2">
            <Text className="mb-1">Name</Text>
            <TextInput
              value={formData.name}
              onChangeText={(text) => handleChange("name", text)}
              placeholder="Enter your name"
              placeholderTextColor="#aaaaaa"
              defaultValue={userInfo?.name || ""}
              className="border border-zinc-300 pl-3 text-black rounded-lg"
            />
            {errors.name ? (
              <Text className="text-red-500">{errors.name}</Text>
            ) : null}
          </View>

          <View className="gap-2">
            <Text className="mb-1">Last Name</Text>
            <TextInput
              value={formData.lastName}
              onChangeText={(text) => handleChange("lastName", text)}
              placeholder="Enter your last name"
              placeholderTextColor="#aaaaaa"
              defaultValue={userInfo?.lastName || ""}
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

export default EditUser;
