import { useRouter } from "expo-router";
import { TouchableOpacity, Text, View } from "react-native";
import StyledView from "@/components/StyledView";
import Ionicons  from "@expo/vector-icons/Ionicons";
import { FlashList } from "@shopify/flash-list"

const Profile = () => {

  const router = useRouter()

  const menu_items = [
    {
      title: "Edit Personal info",
      icon: () => <Ionicons size={24} name='person-outline' />,
      route: '/editUser'
    },
    {
      title: "Add Card",
      icon: () => <Ionicons size={24} name='card-outline' />,
      route: '/addCart'
    },
  ]

  return (
    <StyledView className="flex-1 p-5">
      <FlashList data={menu_items} renderItem={({item}) => <TouchableOpacity
      className="bg-white p-5 mb-4 rounded-lg flex-row items-center justify-between border border-zinc-400"
      onPress={()=>{
        router.push(item.route as any)
      }}>
        <View className='flex-row items-center gap-4'>
          {item.icon()}
          <Text className="font-medium text-lg">{item.title}</Text>
        </View>
        <Ionicons size={20} name='arrow-forward-outline' />
      </TouchableOpacity>}/>
    </StyledView>
  );
}

export default Profile;