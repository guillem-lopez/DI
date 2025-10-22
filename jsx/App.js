import { View, Text } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";

//1. Crea una funció (anomenada nom()) 
//que mostre un component Text amb el teu nom complet

/*const nom = () => {
  return (
    <View>
    <Text>Guillem López</Text>
    </View>
  );
}*/


//2. Modifica-la per a que el contingut del 
// text el reba com a paràmetre textAMostrar

/*const nom = (textAMostrar) => {
  return (
   <View>
    <Text>{textAMostrar}</Text>
    </View>
  );
}

const Inici = () => {
  return (
    <PaperProvider>
      {textAMostrar("Guillem López")}
    </PaperProvider>
  );
}*/


//3. Torna-la a modificar per a poder passar-li l’estil a aplicar al text



const Nom = ({ textAMostrar, estilo }) => {
  return (
    <View>
      <Text style={estilo}>{textAMostrar}</Text>
    </View>
  );
};

const Inici = () => {
  return (
    <PaperProvider>
      <Nom textAMostrar="Guillem López" estilo={{ fontSize: 20, color: "green" }} />
    </PaperProvider>
  );
};

export default Inici;


//4. Crea una funció (anomenada dades()) que mostre un 
// component TextInput
//(de la llibreria react-native-paper). 


