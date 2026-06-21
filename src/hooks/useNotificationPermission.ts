import { useEffect,useState } from "react";
import * as Notifications from "expo-notifications"

export function useNotificationPermission(){
    const [granted,setGranted] = useState(false)

    async function requestPermission() {
        const {status:existingStatus}= await Notifications.getPermissionsAsync()

        let finalStatus = existingStatus

        if(existingStatus !== "granted")
        {
            const {status} = await Notifications.requestPermissionsAsync()

            finalStatus = status

            setGranted(finalStatus === "granted")
        }
        return granted
    }   

    useEffect(()=>{
        requestPermission()
    },[])
}