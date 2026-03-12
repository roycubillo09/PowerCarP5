import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor:'#0f172a' }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerText}>Nuestra Historia</Text>
        </View>

        <Text style={styles.title}>
          Sobre Power<Text style={{ color: '#ff3b30' }}>CAR</Text>
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nuestra Misión</Text>

          <Text style={styles.text}>
            En PowerCAR, nos comprometemos a proporcionar servicios de reparación y mantenimiento automotriz de la más alta calidad.
            Nuestro equipo de profesionales certificados trabaja con las mejores tecnologías para garantizar que tu vehículo esté en perfecto estado.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nuestros Valores</Text>

          <View style={styles.valueItem}>
            <View style={styles.iconContainer}>
              <Image source={require('../assets/history/calidad.png')} style={styles.valueImage}/>
            </View>
            <Text style={styles.valueText}>
              <Text style={styles.bold}>Calidad:</Text> Garantizamos el mejor servicio
            </Text>
          </View>

          <View style={styles.valueItem}>
            <View style={styles.iconContainer}>
              <Image source={require('../assets/history/profesionalismo.png')} style={styles.valueImage}/>
            </View>
            <Text style={styles.valueText}>
              <Text style={styles.bold}>Profesionalismo:</Text> Equipo capacitado y certificado
            </Text>
          </View>

          <View style={styles.valueItem}>
            <View style={styles.iconContainer}>
              <Image source={require('../assets/history/puntualidad.png')} style={styles.valueImage}/>
            </View>
            <Text style={styles.valueText}>
              <Text style={styles.bold}>Puntualidad:</Text> Entrega en el tiempo acordado
            </Text>
          </View>

          <View style={styles.valueItem}>
            <View style={styles.iconContainer}>
              <Image source={require('../assets/history/precio.png')} style={styles.valueImage}/>
            </View>
            <Text style={styles.valueText}>
              <Text style={styles.bold}>Precios justos:</Text> Transparencia en nuestros costos
            </Text>
          </View>

        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nuestro Equipo</Text>

          <Text style={styles.text}>
            Contamos con un equipo de mecánicos expertos con más de 15 años de experiencia en el ramo automotriz.
            Nuestros profesionales se mantienen constantemente actualizados con las últimas tecnologías y técnicas de reparación.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Servicios Destacados</Text>

          <View style={styles.serviceItem}>
            <Image source={require('../assets/history/check.png')} style={styles.checkIcon}/>
            <Text style={styles.serviceText}>Mantenimiento general</Text>
          </View>

          <View style={styles.serviceItem}>
            <Image source={require('../assets/history/check.png')} style={styles.checkIcon}/>
            <Text style={styles.serviceText}>Diagnóstico computarizado</Text>
          </View>

          <View style={styles.serviceItem}>
            <Image source={require('../assets/history/check.png')} style={styles.checkIcon}/>
            <Text style={styles.serviceText}>Reparación de motores</Text>
          </View>

          <View style={styles.serviceItem}>
            <Image source={require('../assets/history/check.png')} style={styles.checkIcon}/>
            <Text style={styles.serviceText}>Sistema de frenos</Text>
          </View>

          <View style={styles.serviceItem}>
            <Image source={require('../assets/history/check.png')} style={styles.checkIcon}/>
            <Text style={styles.serviceText}>Suspensión y alineación</Text>
          </View>

          <View style={styles.serviceItem}>
            <Image source={require('../assets/history/check.png')} style={styles.checkIcon}/>
            <Text style={styles.serviceText}>Sistema eléctrico</Text>
          </View>

        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ubicación y Contacto</Text>

          <Text style={styles.text}>
            <Ionicons name="location" size={16} color="#ff3b30" /> San José, Costa Rica
          </Text>

          <Text style={styles.text}>
            <Ionicons name="call" size={16} color="#ff3b30" /> Tel: 8888-8888
          </Text>

          <Text style={styles.text}>
            <Ionicons name="mail" size={16} color="#ff3b30" /> Email: taller@powercar.com
          </Text>
        </View>

        <TouchableOpacity
          style={styles.contactBtn}
          onPress={() => navigation.navigate('Contact')}
        >
          <Text style={styles.contactText}>Contáctanos</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:'#0f172a',
padding:20
},

header:{
flexDirection:'row',
alignItems:'center',
marginBottom:20
},

headerText:{
fontSize:24,
fontWeight:'bold',
marginLeft:10,
color:'#fff'
},

title:{
fontSize:28,
fontWeight:'bold',
textAlign:'center',
marginBottom:30,
color:'#fff'
},

section:{
marginBottom:25,
padding:15,
backgroundColor:'#1e293b',
borderRadius:12
},

sectionTitle:{
fontSize:20,
fontWeight:'bold',
marginBottom:12,
color:'#ff3b30'
},

text:{
fontSize:16,
lineHeight:24,
color:'#cbd5f5'
},

valueItem:{
flexDirection:'row',
alignItems:'center',
marginBottom:20
},

iconContainer:{
backgroundColor:'#fff',
width:50,
height:50,
borderRadius:12,
alignItems:'center',
justifyContent:'center',
marginRight:16
},

valueImage:{
width:28,
height:28,
resizeMode:'contain'
},

valueText:{
fontSize:16,
flex:1,
color:'#fff'
},

bold:{
fontWeight:'bold'
},

serviceItem:{
flexDirection:'row',
alignItems:'center',
marginBottom:10
},

serviceText:{
color:'#cbd5f5',
fontSize:16
},

checkIcon:{
width:18,
height:18,
marginRight:10,
resizeMode:'contain'
},

contactBtn:{
backgroundColor:'#ff3b30',
padding:15,
borderRadius:12,
alignItems:'center',
marginTop:10
},

contactText:{
color:'#fff',
fontWeight:'bold',
fontSize:16
}

});