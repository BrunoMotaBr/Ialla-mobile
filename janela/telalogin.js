import {SafeAreaView, Text, TextInput, Button, View, Alert, Image} from 'react-native'
import {useState} from 'react'

const TelaLogin = ({navigation}) => {
  const[email, setEmail] = useState();
  const[senha, setSenha] = useState();
  function acesso(){
    if(email === 'adm' && senha === "123"){
        navigation.navigate("Menu")
    }else{
      Alert.alert('Email ou senha errado')
    }
  }

   return(
     <SafeAreaView>
            <Text>Acesso ao sistema</Text>
            <View>
                <TextInput placeholder="Digite seu Email"
                      value={email} onChangeText={setEmail}
                        />
                <TextInput placeholder="Digite sua Senha"
                      value={senha} onChangeText={setSenha}
                      secureTextEntry
                      />
                <Button title="Acessar" onPress={acesso}/>
            </View>
     </SafeAreaView>
   )
}

export default TelaLogin
