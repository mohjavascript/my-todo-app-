import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Keyboard,
  Dimensions,
} from "react-native";
import Task from "../app/components/task";

const { width } = Dimensions.get("window");

const HomeScreen = () => {
  const [task, setTask] = useState("");
  const [taskItems, setTaskItems] = useState([]);
  const [finishTasks, setFinishTasks] = useState(0);
  const [remaintasks, setRemainTasks] = useState(0);
  
  // إضافة مهمة جديدة
  const handleAddTask = () => {
    if (task.trim() === "") return;
    
    setTaskItems([...taskItems, task]);
    setRemainTasks(remaintasks + 1);
    setTask("");
    Keyboard.dismiss();
  };
  
  // إكمال مهمة
  const completetask = (index) => {
    let copyTaskItems = [...taskItems];
    
    copyTaskItems.splice(index, 1);
    setRemainTasks(remaintasks - 1);
    setFinishTasks(finishTasks + 1);
    setTaskItems(copyTaskItems);
  };
  
  // إعادة تعيين الكل
  const handleResetAll = () => {
    setFinishTasks(0);
    setRemainTasks(0);
    setTaskItems([]);
    setTask("");
  };
  
  // مسح حقل الإدخال
  const clearInput = () => {
    setTask("");
  };

  return (
    <View style={styles.container}>
      {/* العنوان الرئيسي */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>قائمة المهام اليومية</Text>
        <Text style={styles.headerSubtitle}>سجل مهامك وانجزها بسهولة</Text>
      </View>
      
      {/* الإحصائيات */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, styles.pendingCard]}>
          <Text style={styles.statNumber}>{remaintasks}</Text>
          <Text style={styles.statLabel}>متبقي</Text>
        </View>
        
        <View style={[styles.statCard, styles.completedCard]}>
          <Text style={styles.statNumber}>{finishTasks}</Text>
          <Text style={styles.statLabel}>مكتمل</Text>
        </View>
      </View>
      
      {/* زر الإعادة */}
      <TouchableOpacity 
        style={styles.resetButton} 
        onPress={handleResetAll}
      >
        <Text style={styles.resetButtonText}>مسح الكل</Text>
      </TouchableOpacity>
      
      {/* قسم المهام */}
      <View style={styles.tasksSection}>
        <Text style={styles.sectionTitle}>المهام الحالية</Text>
        
        {taskItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>لا يوجد مهام حالياً</Text>
            <Text style={styles.emptyStateHint}>
              أضف مهامك الأولى من الأسفل
            </Text>
          </View>
        ) : (
          <ScrollView style={styles.tasksList}>
            {taskItems.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                onPress={() => completetask(index)}
                style={styles.taskItem}
              >
                <Task text={item} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>
      
      {/* أدوات الإضافة */}
      <View style={styles.inputArea}>
        <View style={styles.inputBox}>
          <TextInput
            onChangeText={(text) => setTask(text)}
            value={task}
            placeholder="اكتب المهمة هنا..."
            placeholderTextColor="#888"
            style={styles.textInput}
            onSubmitEditing={handleAddTask}
          />
          
          {task.length > 0 && (
            <TouchableOpacity 
              style={styles.clearBtn} 
              onPress={clearInput}
            >
              <Text style={styles.clearBtnText}>x</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity
          style={styles.addBtn}
          onPress={handleAddTask}
        >
          <Text style={styles.addBtnText}>إضافة</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#4a6fa5",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  
  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 5,
  },
  
  headerSubtitle: {
    fontSize: 16,
    color: "#e0e7ff",
    textAlign: "center",
  },
  
  statsContainer: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 20,
  },
  
  statCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 12,
    marginHorizontal: 5,
  },
  
  pendingCard: {
    backgroundColor: "#e3f2fd",
    borderWidth: 1,
    borderColor: "#bbdefb",
  },
  
  completedCard: {
    backgroundColor: "#e8f5e9",
    borderWidth: 1,
    borderColor: "#c8e6c9",
  },
  
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
  },
  
  statLabel: {
    fontSize: 14,
    color: "#555",
  },
  
  resetButton: {
    backgroundColor: "#ffebee",
    marginHorizontal: 20,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ffcdd2",
  },
  
  resetButtonText: {
    color: "#d32f2f",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  
  tasksSection: {
    flex: 1,
    backgroundColor: "white",
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    textAlign: "right",
  },
  
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  
  emptyStateText: {
    fontSize: 18,
    color: "#777",
    marginBottom: 10,
    textAlign: "center",
  },
  
  emptyStateHint: {
    fontSize: 14,
    color: "#aaa",
    textAlign: "center",
  },
  
  tasksList: {
    flex: 1,
  },
  
  taskItem: {
    marginBottom: 10,
  },
  
  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  
  inputBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  
  textInput: {
    flex: 1,
    height: 45,
    fontSize: 16,
    color: "#333",
    textAlign: "right",
    paddingVertical: 0,
  },
  
  clearBtn: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: "#ddd",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  
  clearBtnText: {
    color: "#777",
    fontSize: 16,
    fontWeight: "bold",
  },
  
  addBtn: {
    backgroundColor: "#4a6fa5",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  
  addBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default HomeScreen;