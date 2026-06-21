import {
  Text,
  View,
  TextInput,
  Alert,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useMMKVObject } from "react-native-mmkv";
import { useRouter } from "expo-router";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const AddCart = () => {
  const [userInfo, setUserInfo] = useMMKVObject("userInfo");
  const [cardInfo, setCardInfo] = useMMKVObject("cardInfo");
  const router = useRouter();

  const [formData, setFormData] = useState({
    number: "",
    cvv: "",
    expdate: "",
    balance: "",
  });

  const [errors, setErrors] = useState({
    number: "",
    expdate: "",
    cvv: "",
  });

  const validate = () => {
    const newErrors = {
      number: "",
      expdate: "",
      cvv: "",
    };

    if (!formData.number.trim()) newErrors.number = "Card number is required";
    else if (formData.number.length !== 16)
      newErrors.number = "Invalid card number";

    if (!formData.expdate.trim())
      newErrors.expdate = "Expiration date is required";
    else if (formData.expdate.length !== 4)
      newErrors.expdate = "Invalid expiration Date";

    if (!formData.cvv.trim()) newErrors.cvv = "CVV is required";
    else if (formData.cvv.length !== 3) newErrors.cvv = "Invalid CVV";

    setErrors(newErrors);

    return Object.values(newErrors).every((error) => error === "");
  };

  const handleChange = (name, value) => {
    setFormData((prevState) => ({ ...prevState, [name]: value }));
    setErrors((prevState) => ({ ...prevState, [name]: "" }));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setCardInfo(formData);
    console.log(formData);
    Alert.alert("Card successfuly added");
    router.back();
  };

  useEffect(() => {
    if (cardInfo) {
      setFormData(cardInfo);
    }
  }, [cardInfo]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          backgroundColor: "#ffffff",
        }}
        enableOnAndroid={true}
        extraScrollHeight={90}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 p-5 mt-10">
          <Text className="text-3xl font-medium mb-5">Add Card Details</Text>

          <View className="relative w-full p-5 h-[210px] bg-linear-to-r from-cyan-400 to-blue-700 rounded-2xl">
            <Text className="text-white font-bold text-3xl">{`${formData.number.slice(0, 4)}${formData.number.length >= 4 ? "-" : ""}${formData.number.slice(4, 8)}${formData.number.length >= 8 ? "-" : ""}${formData.number.slice(8, 12)}${formData.number.length >= 12 ? "-" : ""}${formData.number.slice(12, 16)}`}</Text>

            <Text className="absolute bottom-5 left-5 text-white font-medium">
              {userInfo?.name.toUpperCase()} {userInfo?.lastName}
            </Text>

            <View className="absolute bottom-5 right-5 flex-row gap-6">
              <Text className="text-white font-medium">
                {formData.expdate.slice(0, 2)}
                {formData.expdate.length >= 2 ? "/" : ""}
                {formData.expdate.slice(2, 4)}
              </Text>
              <Text className="text-white font-medium">{formData.cvv}</Text>
            </View>
          </View>

          <View className="mt-5 gap-3">
            <View className="gap-1">
              <Text className="mb-1">Card number</Text>
              <TextInput
                value={formData.number}
                inputMode="numeric"
                maxLength={16}
                onChangeText={(text) => handleChange("number", text)}
                placeholder="Enter your card number"
                placeholderTextColor="#aaaaaa"
                className="border border-zinc-300 pl-3 text-black rounded-lg"
              />
              {errors.number ? (
                <Text className="text-red-500">{errors.number}</Text>
              ) : null}
            </View>

            <View className="gap-1">
              <Text className="mb-1">Expiration date</Text>
              <TextInput
                value={formData.expdate}
                inputMode="numeric"
                maxLength={4}
                onChangeText={(text) => handleChange("expdate", text)}
                placeholder="Enter the date"
                placeholderTextColor="#aaaaaa"
                className="border border-zinc-300 pl-3 text-black rounded-lg"
              />
              {errors.expdate ? (
                <Text className="text-red-500">{errors.expdate}</Text>
              ) : null}
            </View>

            <View className="gap-1">
              <Text className="mb-1">CVV</Text>
              <TextInput
                value={formData.cvv}
                inputMode="numeric"
                maxLength={3}
                onChangeText={(text) => handleChange("cvv", text)}
                placeholder="Enter your CVV"
                placeholderTextColor="#aaaaaa"
                className="border border-zinc-300 pl-3 text-black rounded-lg"
              />
              {errors.cvv ? (
                <Text className="text-red-500">{errors.cvv}</Text>
              ) : null}
            </View>

            <View className="gap-1">
              <Text className="mb-1">Initial Balance(optional)</Text>
              <TextInput
                value={formData.balance}
                inputMode="numeric"
                onChangeText={(text) => handleChange("balance", text)}
                placeholder="Enter initial balance"
                placeholderTextColor="#aaaaaa"
                className="border border-zinc-300 pl-3 text-black rounded-lg"
              />
            </View>
            <TouchableOpacity
              onPress={handleSubmit}
              className="bg-[#1a1f6b] py-6 rounded-2xl mt-3"
            >
              <Text className="text-center text-white text-xl">Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </TouchableWithoutFeedback>
  );
};

export default AddCart;
