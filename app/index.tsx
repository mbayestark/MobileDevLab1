import { Image, StyleSheet, Text, View } from 'react-native';

function ProfileCard() {
  const user = {
    name: "DAUSTIAN",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Mobile developer | React Native enthusiast",
    followers: 1234,
    following: 567
  };
  
  return (
    <View style={styles.container}>
      <Image source={{ uri: user.avatar }} style={{ width: 100, height: 100, borderRadius: 50 }} />
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{user.name}</Text>
      <Text style={{ fontSize: 16, color: 'gray'}}>{user.bio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding:16,
    borderRadius: 8,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    alignItems: 'center',
    backgroundColor: 'white',
    shadowColor: 'black',
  }
});
export default ProfileCard;