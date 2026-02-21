import React, { useState } from 'react';
import {
  View, Text, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity,
  StyleSheet, Alert, ImageBackground, Image
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

export default function App() {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const realizarLogin = () => {
    if (email === '' || senha === '') {
      Alert.alert("Preencha todos os campos");
    } else {
      Alert.alert("Bem-vindo(a) " + email);
    }
  };

  return (
    <ImageBackground
      source={require('./assets/Fundo.png')}
      resizeMode="cover"
      style={styles.fundo}
    >

      <KeyboardAvoidingView
        style={styles.safeArea}
        behavior={Platform.OS === 'os' ? 'padding' : 'height'} 
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >

        <View style={styles.card}>
          <Image
            source={require("./assets/Logo.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />

          <TextInput
            placeholder="Digite seu e-mail"
            placeholderTextColor="#000"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="visible-password"
          />

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Digite sua senha"
              placeholderTextColor="#000"
              style={[styles.inputSenha]}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
            />

            <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
              <Ionicons
                name={mostrarSenha ? "eye-outline" : "eye-off-outline"}
                size={22}
                color="#D7262E"
              />
            

            </TouchableOpacity>
          </View>

            <TouchableOpacity>
                <Text style={styles.forgotPasswd}>Esqueci Minha Senha</Text>
            </TouchableOpacity>

            <TouchableOpacity>
                <Text style={styles.createAct}>Criar Conta</Text>
            </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao]} // Vários estilos
            onPress={realizarLogin}
          >
            <Text style={styles.textoBotao}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    height: '100%',
    justifyContent: 'center',
    padding: 20,
    borderRadius: 20,
    
  },

  fundo: {
    flex: 1,
  },

card: {
  backgroundColor: 'rgba(0, 0, 0, 0.61)',
  borderRadius: 20,
  padding: 25,
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.25,
  shadowRadius: 4,
  elevation: 8,
},

  logoImage: {
    width: "100%",
    height: "35%",
  },

  input: {
    backgroundColor: '#ffffff7d',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginBottom: 20,
    padding: 15,
    borderRadius: 5,
    color: '#000'
  },

  inputSenha: {
    flex: 1,
    height: 50,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff7d',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginBottom: 20,
    paddingHorizontal: 15,
    borderRadius: 5
  },


  botao: {
    backgroundColor: '#D7262E',
    padding: 15,
    borderRadius: 10,
    marginTop: 10
  },

  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15
  },

  forgotPasswd: {
    fontWeight: 'bold',
    color: '#D7262E',
    textDecorationLine: 'underline',
    textAlign: 'center'
  },

  createAct: {
    fontWeight: 'bold',
    paddingTop: 10,
    color: '#D7262E',
    textDecorationLine: 'underline',
    textAlign: 'center'
  }
});