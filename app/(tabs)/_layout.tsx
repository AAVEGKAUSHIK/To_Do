import React from 'react'
import { Tabs } from 'expo-router'
import {Ionicons} from '@expo/vector-icons'
import useTheme from '@/hooks/useTheme'

const Tabslayout = () => {
    const {colors} = useTheme()
  return (
    <Tabs screenOptions={{tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
        backgroundColor: colors.surface,
        paddingTop: 5,
        borderTopWidth: 1,
        borderColor: colors.border
    },
    tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: 600
    },
    headerShown: false
    }}>
        <Tabs.Screen name='index' options={{title:"Todos", tabBarIcon: ({color, size}) => (
            <Ionicons name='flash-outline' size={size} color={color} />
        )}}></Tabs.Screen>

        <Tabs.Screen name='setting' options={{title:"Settings", tabBarIcon: ({color, size}) => (
            <Ionicons name='settings' size={size} color={color} />
        )}}></Tabs.Screen>
    </Tabs>
  )
}

export default Tabslayout