

// import React from 'react';
// import { SafeAreaView, View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ScrollView } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// export default function App() {

//   const categories = ["All", "Star", "Trending", "New"];

//   const profiles = [
//     { id: '1', name: 'Khushi', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '2', name: 'Priya Singh', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '3', name: 'Queen', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '4', name: 'Simar', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '5', name: 'Queen Muskan', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '6', name: 'Moon', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//   ];

//   const renderProfile = ({ item }) => (
//     <View style={styles.profileCard}>
//       <Image source={item.image} style={styles.avatar} />

//       <View style={styles.infoContainer}>
//         <Text style={styles.name}>{item.name}</Text>
//         <View style={styles.voiceRow}>
//           <Image source={require('./assets/play.png')} style={styles.iconSmall} />
//           <Image source={require('./assets/soundwave.png')} style={styles.waveIcon} />
//         </View>
//         <Text style={styles.lang}>{item.languages}</Text>
//       </View>

//       <View style={styles.rightContainer}>
//         <View style={styles.statusRow}>
//           <View style={styles.onlineDot} />
//           <Text style={styles.onlineText}>online</Text>
//         </View>
//         <TouchableOpacity style={styles.callBtn}>
//           <Text style={styles.callText}>📞 Call Now</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>

//       {/* Balance & Recharge */}
//       <View style={styles.topRow}>
//         <View style={styles.balanceBox}>
//           <Text style={styles.balanceText}>₹30.25</Text>
//           <Text style={styles.plus}>+</Text>
//         </View>
//       </View>

// <LinearGradient>
//     <View style={styles.rechargeBox}>
//         <Image source={require('./assets/call.png')} style={styles.offerIcon} />
//         <View>
//           <Text style={styles.offerText}>Talk for 20 mins</Text>
//           <Text style={styles.offerPrice}>₹89 <Text style={styles.oldPrice}>₹114</Text>  -22%</Text>
//         </View>
//         <TouchableOpacity style={styles.rechargeBtn}>
//           <Text style={styles.rechargeText}>Recharge</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Categories */}
//       <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
//         {categories.map((cat, index) => (
//           <TouchableOpacity key={index} style={styles.catBtn}>
//             <Text style={styles.catText}>{cat}</Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>

// </LinearGradient>
      
//       {/* Profiles */}
//       <FlatList
//         data={profiles}
//         renderItem={renderProfile}
//         keyExtractor={item => item.id}
//         contentContainerStyle={{ paddingBottom: 20 }}
//       />

//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#1b0058', padding: 10 },
  
//   // Top Balance
//   topRow: { flexDirection: 'row', justifyContent: 'flex-end' },
//   balanceBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#222', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20,borderWidth:2,borderColor:"white" },
//   balanceText: { color: '#fff', fontSize: 16, fontWeight: 'bold', },
//   plus: { color: '#fff', marginLeft: 5, fontSize: 18 },

//   // Recharge Box
//   rechargeBox: { flexDirection: 'row', height:150,backgroundColor: '#2d007a', padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 15 },
//   offerIcon: { width: 40, height: 40, marginRight: 10 },
//   offerText: { color: '#fff', fontSize: 14 },
//   offerPrice: { color: '#0f0', fontSize: 14, fontWeight: 'bold' },
//   oldPrice: { textDecorationLine: 'line-through', color: '#aaa' },
//   rechargeBtn: { marginLeft: 'auto', backgroundColor: '#9c4dff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
//   rechargeText: { color: '#fff', fontSize: 12 },

//   // Categories
//   catRow: { marginVertical: 15 },
//   catBtn: { backgroundColor: 'white', paddingHorizontal: 14,  borderRadius: 20, marginRight: 10,p:10 },
//   catText: { color: 'black', fontSize: 14 },

//   // Profile Cards
//   profileCard: { flexDirection: 'row', backgroundColor: '#0034b5', padding: 10, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
//   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
//   infoContainer: { flex: 1 },
//   name: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
//   voiceRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
//   iconSmall: { width: 16, height: 16, marginRight: 5 },
//   waveIcon: { width: 40, height: 16 },
//   lang: { color: '#ccc', fontSize: 12 },

//   rightContainer: { alignItems: 'flex-end' },
//   statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
//   onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'lime', marginRight: 4 },
//   onlineText: { color: '#fff', fontSize: 12 },
//   callBtn: { backgroundColor: '#00aaff', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
//   callText: { color: '#fff', fontSize: 12 }
// });




















// import React from 'react';
// import { SafeAreaView, View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ScrollView } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

// export default function App() {

//   const categories = ["All", "Star", "Trending", "New"];

//   const profiles = [
//     { id: '1', name: 'Khushi', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '2', name: 'Priya Singh', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '3', name: 'Queen', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '4', name: 'Simar', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '5', name: 'Queen Muskan', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//     { id: '6', name: 'Moon', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
//   ];

//   const renderProfile = ({ item }) => (
//     <View style={styles.profileCard}>
//       <Image source={item.image} style={styles.avatar} />

//       <View style={styles.infoContainer}>
//         <Text style={styles.name}>{item.name}</Text>
//         <View style={styles.voiceRow}>
//           <Image source={require('./assets/play.png')} style={styles.iconSmall} />
//           <Image source={require('./assets/soundwave.png')} style={styles.waveIcon} />
//         </View>
//         <Text style={styles.lang}>{item.languages}</Text>
//       </View>

//       <View style={styles.rightContainer}>
//         <View style={styles.statusRow}>
//           <View style={styles.onlineDot} />
//           <Text style={styles.onlineText}>online</Text>
//         </View>
//         <TouchableOpacity style={styles.callBtn}>
//           <Text style={styles.callText}>📞 Call Now</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>

//       {/* Balance & Recharge */}
//       <View style={styles.topRow}>
//         <View style={styles.balanceBox}>
//           <Text style={styles.balanceText}>₹30.25</Text>
//           <Text style={styles.plus}>+</Text>
//         </View>
//       </View>

//       <LinearGradient
//         colors={['#7b2ff7', '#f107a3']}
//         style={styles.gradientContainer}
//       >
//         <View style={[styles.rechargeBox, { backgroundColor: 'transparent' }]}>
//           <Image source={require('./assets/call.png')} style={styles.offerIcon} />
//           <View>
//             <Text style={styles.offerText}>Talk for 20 mins</Text>
//             <Text style={styles.offerPrice}>₹89 <Text style={styles.oldPrice}>₹114</Text> -22%</Text>
//           </View>
//           <TouchableOpacity style={styles.rechargeBtn}>
//             <Text style={styles.rechargeText}>Recharge</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Categories */}
//         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
//           {categories.map((cat, index) => (
//             <TouchableOpacity key={index} style={styles.catBtn}>
//               <Text style={styles.catText}>{cat}</Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>
//       </LinearGradient>

//       {/* Profiles */}
//       <FlatList
//         data={profiles}
//         renderItem={renderProfile}
//         keyExtractor={item => item.id}
//         contentContainerStyle={{ paddingBottom: 20 }}
//       />

//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#1b0058', padding: 10 },

//   // Top Balance
//   topRow: { flexDirection: 'row', justifyContent: 'flex-end' },
//   balanceBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#222', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, borderWidth: 2, borderColor: "white" },
//   balanceText: { color: '#fff', fontSize: 16, fontWeight: 'bold', },
//   plus: { color: '#fff', marginLeft: 5, fontSize: 18 },

//   // Gradient container wrapping recharge box and categories
//   gradientContainer: {
//     borderRadius: 12,
//     marginTop: 15,
//     padding: 10,
//   },

//   // Recharge Box
//   rechargeBox: { flexDirection: 'row', height: 150, padding: 12, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
//   offerIcon: { width: 40, height: 40, marginRight: 10 },
//   offerText: { color: '#fff', fontSize: 14 },
//   offerPrice: { color: '#0f0', fontSize: 14, fontWeight: 'bold' },
//   oldPrice: { textDecorationLine: 'line-through', color: '#aaa' },
//   rechargeBtn: { marginLeft: 'auto', backgroundColor: '#9c4dff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
//   rechargeText: { color: '#fff', fontSize: 12 },

//   // Categories
//   catRow: { marginVertical: 15 },
//   catBtn: { backgroundColor: 'white', paddingHorizontal: 14, borderRadius: 20, marginRight: 10, paddingVertical: 10 },
//   catText: { color: 'black', fontSize: 14 },

//   // Profile Cards
//   profileCard: { flexDirection: 'row', backgroundColor: '#0034b5', padding: 10, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
//   avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
//   infoContainer: { flex: 1 },
//   name: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
//   voiceRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
//   iconSmall: { width: 16, height: 16, marginRight: 5 },
//   waveIcon: { width: 40, height: 16 },
//   lang: { color: '#ccc', fontSize: 12 },

//   rightContainer: { alignItems: 'flex-end' },
//   statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
//   onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'lime', marginRight: 4 },
//   onlineText: { color: '#fff', fontSize: 12 },
//   callBtn: { backgroundColor: '#00aaff', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
//   callText: { color: '#fff', fontSize: 12 }
// });










import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function App() {

  const categories = ["All", "Star", "Trending", "New"];

  const profiles = [
    { id: '1', name: 'Khushi', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
    { id: '2', name: 'Priya Singh', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
    { id: '3', name: 'Queen', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
    { id: '4', name: 'Simar', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
    { id: '5', name: 'Queen Muskan', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
    // { id: '6', name: 'Moon', languages: 'हिन्दी, English', image: require('./assets/girl.png') },
  ];

  const renderProfile = ({ item }) => (
    <View style={styles.profileCard}>
      <Image source={item.image} style={styles.avatar} />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.voiceRow}>
          <Image source={require('./assets/play.png')} style={styles.iconSmall} />
          <Image source={require('./assets/soundwave.png')} style={styles.waveIcon} />
        </View>
        <Text style={styles.lang}>{item.languages}</Text>
      </View>

      <View style={styles.rightContainer}>
        <View style={styles.statusRow}>
          <View style={styles.onlineDot} />
          <Text style={styles.onlineText}>online</Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Text style={styles.callText}>📞 Call Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* Balance & Recharge */}
      <View style={styles.topRow}>
        <View style={styles.balanceBox}>
          <Text style={styles.balanceText}>₹30.25</Text>
          <Text style={styles.plus}>+</Text>
        </View>
      </View>

      {/* Recharge card with gradient */}
      <LinearGradient
        colors={['#32a889', '#32374a']}
          start={{ x: 0, y: 1 }}         // Start at top center
  end={{ x: 0.4, y: 1}}   
        style={[styles.rechargeBox, { backgroundColor: 'transparent' }]}
      >
        <Image source={require('./assets/call.png')} style={styles.offerIcon} />
        <View>
          <Text style={styles.offerText}>Talk for 20 mins</Text>
          <Text style={styles.offerPrice}>₹89 <Text style={styles.oldPrice}>₹114</Text> -22%</Text>
        </View>
        <TouchableOpacity style={styles.rechargeBtn}>
          <Text style={styles.rechargeText}>Recharge</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Categories below the recharge card, outside the gradient */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
        {categories.map((cat, index) => (
          <TouchableOpacity key={index} style={styles.catBtn}>
            <Text style={styles.catText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Profiles */}
      <FlatList
        data={profiles}
        renderItem={renderProfile}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1b0058', padding: 10 },

  // Top Balance
  topRow: { flexDirection: 'row', justifyContent: 'flex-end' },
  balanceBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#222', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, borderWidth: 2, borderColor:"white" },
  balanceText: { color: '#fff', fontSize: 16, fontWeight: 'bold', },
  plus: { color: '#fff', marginLeft: 5, fontSize: 18 },

  // Recharge Box with gradient container styles
  rechargeBox: { flexDirection: 'row', height: 150, borderRadius: 12, padding: 12, alignItems: 'center', marginTop: 15 },

  offerIcon: { width: 40, height: 40, marginRight: 10 },
  offerText: { color: '#fff', fontSize: 14 },
  offerPrice: { color: '#0f0', fontSize: 14, fontWeight: 'bold' },
  oldPrice: { textDecorationLine: 'line-through', color: '#aaa' },
  rechargeBtn: { marginLeft: 'auto', backgroundColor: '#9c4dff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  rechargeText: { color: '#fff', fontSize: 12 },

  // Categories
  catRow: { marginVertical: 8 ,},
  catBtn: { backgroundColor: 'white', paddingHorizontal: 14, borderRadius: 20, marginRight: 10, paddingVertical: 8 },
  catText: { color: 'black', fontSize: 14 },

  // Profile Cards
  profileCard: { flexDirection: 'row', backgroundColor: '#0034b5', padding: 10, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  infoContainer: { flex: 1 },
  name: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  voiceRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  iconSmall: { width: 16, height: 16, marginRight: 5 },
  waveIcon: { width: 40, height: 16 },
  lang: { color: '#ccc', fontSize: 12 },

  rightContainer: { alignItems: 'flex-end' },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'lime', marginRight: 4 },
  onlineText: { color: '#fff', fontSize: 12 },
  callBtn: { backgroundColor: '#00aaff', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  callText: { color: '#fff', fontSize: 12 }
});
