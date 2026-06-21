import {
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import StyledView from "@/components/StyledView";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useMMKVObject } from "react-native-mmkv";
import CategoryCard from "@/components/CategoryCard";
import { router } from "expo-router";
import { useRef, useState } from "react";
import ModalComponent from "@/components/ModalComponent";

export default function HomeScreen() {
  const [expense, setExpense] = useState({
    name: "",
    category: "any",
    amount: 0,
  });
  const [topup, setTopup] = useState(0);
  const [isExpModalVisible, setExpModalVisible] = useState(false);
  const [isTopModalVisible, setTopModalVisible] = useState(false);
  const [userInfo, setUserInfo] = useMMKVObject("userInfo");
  const [cardInfo, setCardInfo] = useMMKVObject("cardInfo");

  const scrollViewRef = useRef(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  const topupOptions = [50, 100, 250, 500];

  const selectOptions = [
    {
      title: "Shopping",
      value: "shopping",
      icon: "cart-outline",
    },
    {
      title: "Grocery",
      value: "grocery",
      icon: "cube-outline",
    },
    {
      title: "Pharmacy",
      value: "pharmacy",
      icon: "medkit-outline",
    },
    {
      title: "Bills",
      value: "bills",
      icon: "wallet-outline",
    },
  ];

  return (
    <StyledView className="flex-1 bg-[#e3e3e3]!">
      <ScrollView
        className="flex-1 bg-white rounded-b-[54px]"
        showsVerticalScrollIndicator={false}
      >
        <ModalComponent
          isModalVisible={isExpModalVisible}
          setModalVisible={setExpModalVisible}
          setMoney={setExpense}
        >
          <View className="h-[500px] bg-white rounded-t-3xl overflow-hidden shadow-2xl shadow-black/10">
            <ScrollView
              ref={scrollViewRef}
              onScroll={(e) => setScrollOffset(e.nativeEvent.contentOffset.y)}
              contentContainerStyle={{ paddingBottom: 43 }}
              scrollEventThrottle={26}
            >
              <View className="px-5 pt-6 pb-5">
                <View className="w-16 h-1.5 rounded-full bg-zinc-200 self-center mb-5" />

                <Text className="text-zinc-900 text-xl font-semibold mb-2 self-auto">
                  Expense name
                </Text>

                <TextInput
                  onChangeText={(text) => {
                    setExpense((prevState) => ({ ...prevState, name: text }));
                  }}
                  placeholder="Enter expense name"
                  placeholderTextColor="#aaaaaa"
                  className="border border-zinc-200 bg-zinc-50 pl-3 text-black rounded-3xl text-lg"
                />

                <Text className="text-zinc-900 text-xl font-semibold mb-2 mt-5">
                  Expense amount
                </Text>

                <TextInput
                  keyboardType="numeric"
                  onChangeText={(text) => {
                    setExpense((prevState) => ({
                      ...prevState,
                      amount: Number(text),
                    }));
                  }}
                  placeholder="Enter amount"
                  placeholderTextColor="#aaaaaa"
                  className="border border-zinc-200 bg-zinc-50 pl-3 text-black rounded-3xl text-lg"
                />

                <View className="mt-4 rounded-3xl border border-zinc-200 bg-zinc-50 p-3">
                  <Text className="text-zinc-500 text-sm mb-3">Category</Text>
                  <View className="flex-row flex-wrap gap-3">
                    {selectOptions.map((item) => (
                      <TouchableOpacity
                        key={item.value}
                        onPress={() => {
                          setExpense((prevState) => ({
                            ...prevState,
                            category: item.value,
                          }));
                        }}
                        className={`${item.value === expense.category ? "bg-linear-to-r from-[#44bbee] to-[#888ff3]" : "bg-white"} flex-row items-center gap-3 rounded-3xl border border-zinc-200  px-4 py-3 shadow-sm shadow-black/5`}
                      >
                        <View className="w-10 h-10 rounded-2xl bg-[#1a1f6b]/10 items-center justify-center">
                          <Ionicons
                            name={item.icon}
                            size={20}
                            color={`${item.value === expense.category ? "#ffffff" : "#1a1f6b"}`}
                          />
                        </View>
                        <Text
                          className={`${item.value === expense.category ? "text-white" : "text-zinc-900"} font-semibold`}
                        >
                          {item.title}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    setCardInfo((prevState) => ({
                      ...prevState,
                      balance: Number(prevState.balance) - expense.amount,
                      expenses: [...(prevState.expenses || []), expense] ,
                    }));
                    setExpModalVisible(false);
                    Alert.alert('Expense added')
                    setExpense({ name: "", category: "any", amount: 0 });
                  }}
                  className="bg-[#1a1f6b] py-5 rounded-3xl mt-6 shadow-lg shadow-[#1a1f6b]/20"
                >
                  <Text className="text-center text-white text-xl font-semibold">
                    Confirm
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </ModalComponent>

        <ModalComponent
          isModalVisible={isTopModalVisible}
          setModalVisible={setTopModalVisible}
          setMoney={setTopup}
        >
          <View className="h-[460px] bg-white rounded-t-3xl overflow-hidden shadow-2xl shadow-black/10">
            <View className="px-5 pt-6 pb-5">
              <View className="w-16 h-1.5 rounded-full bg-zinc-200 self-center mb-5" />
              <Text className="text-zinc-900 text-xl font-semibold mb-2">
                Topup your balance
              </Text>
              <Text className="text-zinc-500 text-sm mb-4">
                Choose a quick amount or enter your own value below.
              </Text>

              <TextInput
                keyboardType="numeric"
                value={topup ? String(topup) : ""}
                onChangeText={(text) => {
                  setTopup(Number(text) || 0);
                }}
                placeholder="Enter amount"
                placeholderTextColor="#aaaaaa"
                className="border border-zinc-200 bg-zinc-50 pl-3 text-black rounded-3xl text-lg"
              />

              <View className="flex-row flex-wrap gap-3 mt-4">
                {topupOptions.map((item) => (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setTopup((prev) => prev + item)}
                    className="px-4 py-3 rounded-3xl border border-zinc-200 bg-zinc-100"
                  >
                    <Text className="text-sm font-semibold text-zinc-700">
                      ${item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                onPress={() => {
                  setCardInfo((prevState) => ({
                    ...prevState,
                    balance: Number(prevState.balance) + topup,
                  }));
                  setTopModalVisible(false);
                  setTopup(0);
                }}
                className="bg-[#1a1f6b] py-5 rounded-3xl mt-6 shadow-lg shadow-[#1a1f6b]/20"
              >
                <Text className="text-center text-white text-xl font-semibold">
                  Topup
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ModalComponent>

        <View className="bg-[#1a1f6b] rounded-b-[54px] p-7 pt-14 overflow-visible">
          <View className="flex-row justify-between mb-6">
            <Ionicons name="grid" size={20} color="white" />
            <Text className="text-white text-2xl font-extrabold">⋮</Text>
          </View>

          <Text className="text-white text-lg font-medium mb-10 ml-1">
            Welcome Back!
          </Text>

          <View className="flex-row items-end gap-5 mb-4">
            <View className="absolute top-1.5 w-25 h-41.5 rounded-[20px] shadow-lg shadow-[#c9a84c]" />
            <View className="absolute top-1.5 w-25 h-41.5 rounded-[20px] overflow-hidden">
              <Image
                source={{
                  uri: "https://i.pinimg.com/736x/8b/d4/13/8bd4136a52a6ae5867eae746a674cbbe.jpg",
                }}
                className="w-full h-full"
              />
            </View>

            <View className="pb-2 ml-35">
              <Text className="text-[#ccc] text-sm mb-1">
                {userInfo?.name ? `${userInfo?.name} ${userInfo?.lastName}` : "Guest"}
              </Text>
              <Text className="text-white text-[28px] font-bold">
                ${cardInfo?.balance}
              </Text>
              <Text className="text-[#aaa] text-[13px] mt-0.5">
                Available Balance
              </Text>
            </View>
          </View>
        </View>

        <View className="mt-20 px-7 pb-10">
          <View className="flex-row justify-between items-center mb-5">
            <Text className="text-zinc-700 text-xl font-bold">Activities</Text>
            <Text className="text-zinc-500 text-sm font-semibold">
              Monthly Report
            </Text>
          </View>

          <View className="flex-row gap-4">
            <View className="flex-18 flex-col gap-4">
              <TouchableOpacity
                onPress={() => {
                  setExpModalVisible(!isExpModalVisible);
                }}
                className="bg-[#ef7c35] p-5 rounded-3xl shadow-lg shadow-zinc-200 justify-between min-h-32.5"
              >
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-white text-base font-bold">Loan</Text>
                  <Text className="text-zinc-200 text-xs font-semibold">
                    Details
                  </Text>
                </View>

                <View className="flex-row justify-between items-center">
                  <Text className="text-zinc-200 text-xs mb-1">Pending</Text>
                  <Text className="text-white text-xl font-extrabold">
                    $2,839.2
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setTopModalVisible(!isTopModalVisible);
                }}
                activeOpacity={0.8}
                className="flex-col bg-[#1a1f6b] rounded-3xl p-10 items-center justify-center gap-2"
              >
                <View className="bg-white/10 rounded-xl p-1.5">
                  <Ionicons
                    name="arrow-up-circle-outline"
                    size={40}
                    color="white"
                  />
                </View>
                <Text className="text-white text-base font-semibold">
                  Topup
                </Text>
              </TouchableOpacity>
            </View>

            <View className="flex-[11] bg-[#1a1f6b] rounded-[30px] overflow-hidden shadow-lg shadow-zinc-200">
              <View className="items-center justify-center pt-6 pb-5">
                <View className="bg-white/10 rounded-2xl p-3">
                  <Ionicons name="server-outline" size={28} color="white" />
                </View>
              </View>

              <View className="bg-white rounded-t-4xl items-center justify-center pt-4 pb-6 px-2 flex-1">
                <Text className="text-zinc-800 text-3xl font-extrabold">
                  18
                </Text>
                <Text className="text-zinc-500 text-sm font-semibold mb-2">
                  Requests
                </Text>
                <Text className="text-zinc-400 text-[10px] text-center">
                  Requests channel
                </Text>

                <View className="flex-row items-center justify-center mt-1">
                  <View className="w-6 h-6 rounded-full bg-red-400 border-[2px] border-white z-40" />
                  <View className="w-6 h-6 rounded-full bg-blue-400 border-[2px] border-white -ml-2 z-30" />
                  <View className="w-6 h-6 rounded-full bg-emerald-400 border-[2px] border-white -ml-2 z-20" />
                  <View className="w-6 h-6 rounded-full bg-amber-500 border-[2px] border-white -ml-2 z-10 items-center justify-center">
                    <Text className="text-white text-[8px] font-bold">+14</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View className="gap-4 mt-5">
            <View className="w-full flex-row justify-between">
              <CategoryCard
                title="Shopping"
                lastDate="20 June 2020"
                hour="2:20 PM"
                iconName="cart-outline"
              />
              <CategoryCard
                title="Grocery"
                lastDate="20 June 2020"
                hour="2:20 PM"
                iconName="cube-outline"
              />
            </View>

            <View className="w-full flex-row justify-between">
              <CategoryCard
                title="Pharmacy"
                lastDate="20 June 2020"
                hour="2:20 PM"
                iconName="medkit-outline"
              />
              <CategoryCard
                title="Bills"
                lastDate="20 June 2020"
                hour="2:20 PM"
                iconName="wallet-outline"
              />
            </View>

            <TouchableOpacity
              onPress={() => router.push("/(tabs)/expenses?category=all")}
              className="mt-4 w-full rounded-3xl border border-zinc-200 bg-white p-5 flex-row items-center justify-between shadow-sm shadow-black/5"
            >
              <Text className="text-zinc-900 text-lg font-semibold">
                All expenses
              </Text>
              <Ionicons name="layers-outline" size={28} color="#1a1f6b" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </StyledView>
  );
}
