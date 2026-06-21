import { Text, View, ScrollView } from "react-native";
import React, { useCallback } from "react";
import { useLocalSearchParams, useFocusEffect, useRouter } from "expo-router";
import { useMMKVObject } from "react-native-mmkv";
import { FlashList } from "@shopify/flash-list";

const Expenses = () => {
  const [cardInfo] = useMMKVObject("cardInfo");
  const { category } = useLocalSearchParams<{ category?: string }>();
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      return () => {
        if (category) {
          router.setParams({ category: "" });
        }
      };
    }, [category, router]),
  );

  const expenses = cardInfo?.expenses ?? [];
  const showAllCategories = !category || category === "any" || category === "all";
  const expenseItems = showAllCategories
    ? expenses
    : expenses.filter((item) => item.category === category);

  const totalSpent = expenseItems.reduce(
    (sum, item) => sum + Number(item?.amount ?? 0),
    0,
  );

  return (
    <View className="flex-1 bg-[#eef2ff]">
      <View className="bg-[#1d267d] px-6 pb-10 pt-12 rounded-b-[54px] shadow-xl shadow-[#1d267d]/20">
        <Text className="text-white text-3xl font-extrabold">Expenses</Text>
        <Text className="text-slate-200 mt-2 text-sm leading-6 max-w-[78%]">
          Your latest spending.
        </Text>

        <View className="mt-6 rounded-3xl bg-white/10 border border-white/15 p-5">
          <Text className="text-slate-200 text-sm">Total spent</Text>
          <Text className="text-white text-4xl font-extrabold mt-2">
            ${totalSpent.toFixed(2)}
          </Text>
          <Text className="text-slate-300 text-sm mt-3">
            {category
              ? `Showing ${category.toUpperCase()} expenses` 
              : `${expenseItems.length} transactions in your feed`}
          </Text>
        </View>
      </View>

      <ScrollView
        className="flex-1 bg-white rounded-t-[54px] px-5 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-slate-900 text-xl font-semibold mb-4">
          Latest transactions
        </Text>

        <FlashList
          className="flex-1 mb-10"
          data={expenseItems}
          renderItem={({ item }) => (
            <View className="mb-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-lg shadow-slate-200/40 ">
              <View className="flex-row items-start justify-between gap-4">
                <View className="flex-1">
                  <Text className="text-xl font-semibold text-slate-900">
                    {item?.name}
                  </Text>
                  <View className="mt-4 items-start rounded-full bg-[#eef2ff] px-3 py-1">
                    <Text className="text-sm font-semibold text-[#2563eb]">
                      {item?.category}
                    </Text>
                  </View>
                </View>
                <Text className="text-3xl font-extrabold text-[#1d267d]">
                  ${item?.amount}
                </Text>
              </View>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={() => (
            <View className="mt-20 items-center justify-center px-4">
              <Text className="text-slate-500 text-lg font-semibold mb-2">
                No expenses found
              </Text>
              <Text className="text-slate-400 text-center text-sm">
                Add a purchase from the home screen to see it appear here with a polished summary.
              </Text>
            </View>
          )}
        />
      </ScrollView>
    </View>
  );
};

export default Expenses;
