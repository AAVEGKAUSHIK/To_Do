import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/assets/styles/Home.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const Header = () => {
    const {colors} = useTheme();
    const HomeStyles = createHomeStyles(colors)
    const todos = useQuery(api.todos.getTodos)

    const completedCount = todos ? (todos.filter((todo) => todo.isCompleted)).length : 0
    const totalTodos = todos ? (todos.length) : 0
    const progressPercentages = totalTodos > 0 ? (completedCount / totalTodos)*100 : 0


  return (
    <SafeAreaView style={HomeStyles.header}>
      <View style={HomeStyles.titleContainer}>
        <LinearGradient colors={colors.gradients.primary} style={HomeStyles.iconContainer}>
          <Ionicons name='flash-outline' size={20} color={'#ffffff'} />
        </LinearGradient>

        <View style={HomeStyles.titleTextContainer}>
          <Text style={HomeStyles.title} >Today&apos;s Tasks</Text>
          <Text style={HomeStyles.subtitle}>
            {completedCount} of {totalTodos} completed
          </Text>
        </View>
      </View>


        <View style={HomeStyles.progressContainer}>
          <View style={HomeStyles.progressBarContainer}>
            <View style={HomeStyles.progressBar}>
              <LinearGradient colors={colors.gradients.success} style={[HomeStyles.progressFill, {width: `${progressPercentages}%`}]}/>
            </View>
            <Text style={HomeStyles.progressText}>{Math.round(progressPercentages)}%</Text>
          </View>
        </View>

    </SafeAreaView>
  )
}

export default Header