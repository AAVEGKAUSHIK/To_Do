import { createHomeStyles } from '@/assets/styles/Home.styles'
import { api } from '@/convex/_generated/api'
import useTheme from '@/hooks/useTheme'
import { useMutation } from 'convex/react'
import { useState } from 'react'
import { View, TextInput, TouchableOpacity, Alert } from 'react-native'
import {LinearGradient} from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
const TodoInput = () => {
    const {colors} = useTheme()
    const HomeStyles = createHomeStyles(colors)
    const [newTodo, setNewTodo] = useState("");
    const addTodo = useMutation(api.todos.addTodos)
    const handleAddTodo = async () => {
        if(newTodo.trim()){
            try {
                await addTodo({text: newTodo.trim()})
                setNewTodo("")
            } catch (error) {
                console.log(`Error in Adding Todo`);
                Alert.alert("Error", "Failed to Add Todo")
            }
        }
    }

    return (
        <View style={HomeStyles.inputSection}>
            <View style={HomeStyles.inputWrapper}>
                <TextInput style={HomeStyles.input} placeholder='What needs to be done?' value={newTodo} onChangeText={setNewTodo} onSubmitEditing={handleAddTodo} placeholderTextColor={colors.textMuted} />
                <TouchableOpacity onPress={handleAddTodo} activeOpacity={0.8} disabled={!newTodo.trim()}>
                    <LinearGradient colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted} style={[HomeStyles.addButton, !newTodo.trim() && HomeStyles.addButtonDisabled]}>
                        <Ionicons name='add' size={24} color={'#ffffff'}></Ionicons>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default TodoInput