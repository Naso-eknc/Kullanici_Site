import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function UserListAsync() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true); 
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await response.json();
      console.log(data);
      setUsers(data);
    } catch (error) {
      console.error('Bir Hata Oluştu:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearUsers = () => {
    setUsers([]); 
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={fetchUsers}
      >
        <Text style={styles.item2}>Kullanıcıları Getir</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: 'red', marginTop: 10 }]}
        onPress={clearUsers}
      >
        <Text style={styles.item2}>Listeyi Sıfırla</Text>
      </TouchableOpacity>

      {loading && <View style={{justifyContent:"center",alignItems:"center"}}><Text style={{ fontSize:15, fontWeight: 'bold' ,textAlign:"center",top:10,margin:10,}}>Yükleniyor...</Text></View>}

      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <Text style={styles.item}>{item.name}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  button: {
    alignItems: 'center',
    backgroundColor: 'gray',
    borderRadius: 10,
    paddingVertical: 10,
  },
  item: {
    padding: 10,
    backgroundColor:"white",
    fontWeight: 'bold',
    elevation:5,
    margin:15,
  },
  item2:{
    fontSize:15,
    fontWeight:"900",
    padding:10,
    color:"white"
  }
});
