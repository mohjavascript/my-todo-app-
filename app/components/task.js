import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
const Task = (props) => {
  return (
    <View style={styles.taskContainer}>
    <View style={styles.square}></View>
    <Text style={styles.tasktext}>{props.text}</Text>
    <View style={styles.circle}></View>
    </View>
  )
}

const styles = StyleSheet.create({

  title: {
    fontSize: "28px",
    fontWeight: "bold",
    paddingTop: "94px",
    paddingLeft: "20px",
    color: "#1A1A1A",
  },

  taskContainer: {
    width: "370px",
    height: "53px",
    marginTop: "20px",
    marginLeft: "20px",
    backgroundColor: "#FFFFFF",
    borderRadius: "10px",

    justifyContent: "space-around",
    flexDirection: "row",
    alignItems: "center",
  },
  square: {
    width: "24px",
    height: "24px",

    backgroundColor: "#55BCF666",
    borderRadius: "5px",
    marginLeft: 13,
  },
  tasktext: {
    fontSize: "16px",
    marginRight: 100,
    maxWidth: 80,
    maxHeight: 80,
  },
  circle: {
    width: "12px",
    height: "12px",
    marginLeft: 100,

    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#55BCF666",
  },
}) 

export default Task
