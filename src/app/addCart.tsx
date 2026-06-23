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
import { Ionicons } from "@expo/vector-icons";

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

  const cardGroups = [0, 1, 2, 3].map((i) =>
    (formData.number.slice(i * 4, i * 4 + 4) || "").padEnd(4, "•"),
  );

  const displayExpiry = formData.expdate
    ? `${formData.expdate.slice(0, 2)}${formData.expdate.length >= 2 ? "/" : ""}${formData.expdate.slice(2, 4)}`
    : "MM/YY";

  const holderName = userInfo
    ? `${userInfo.name} ${userInfo.lastName}`.toUpperCase()
    : "YOUR NAME";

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
          <TouchableOpacity
            className="absolute top-2.5 left-0 p-2"
            onPress={() => router.back()}
            accessibilityLabel="Back"
          >
            <Ionicons name="arrow-back" size={36} color="#000000" />
          </TouchableOpacity>
          <Text className="text-3xl font-medium mb-5 self-end">
            Add Card Details
          </Text>

          <View className="mt-3 rounded-3xl overflow-hidden shadow-2xl">
            <View className="bg-linear-to-br from-[#9252ff] via-[#c23a6b] to-[#ff5303] p-6 h-66 justify-between">
              <View className="flex-row justify-between items-center">
                <View className="flex-row">
                  <View className="w-8 h-8 rounded-full bg-white/40" />
                  <View className="w-8 h-8 rounded-full bg-white/20 -ml-3" />
                </View>
                <Text className="text-white font-bold text-base tracking-[3px]">
                  VISA
                </Text>
              </View>

              <Text className="text-white text-xl font-medium tracking-[5px]">
                {cardGroups.join("  ")}
              </Text>

              <View className="flex-row justify-between items-end">
                <View>
                  <Text className="text-white/50 text-[10px] mb-0.5 tracking-widest">
                    CARD HOLDER
                  </Text>
                  <Text className="text-white font-semibold text-sm">
                    {holderName}
                  </Text>
                </View>
                <View className="items-center">
                  <Text className="text-white/50 text-[10px] mb-0.5 tracking-widest">
                    EXPIRES
                  </Text>
                  <Text className="text-white font-semibold text-sm">
                    {displayExpiry}
                  </Text>
                </View>
                <View className="items-center">
                  <Text className="text-white/50 text-[10px] mb-0.5 tracking-widest">
                    CVV
                  </Text>
                  <Text className="text-white font-semibold text-sm">
                    {"•".repeat(formData.cvv.length) || "•••"}
                  </Text>
                </View>
              </View>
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
