// import React, { useState } from "react";
// import {Alert, Button, Text, TextInput, View } from "react-native";
// import React, { useState } from "react";
// import { Alert} from "react-native";
// import { StyleSheet, Text, View } from "react-native";
// import { Text, View } from "react-native";

// const App=()=>{
//   return(
//    <View style={{backgroundColor:'yellow'}}>
    
//       <Text style={{fontSize:30,}}>ALLAH O AKBAR</Text>
//       <Text style={{fontSize:30,backgroundColor:'green'}}>Say Darood e Pak</Text>
//       <View style={{backgroundColor:'red'}}>
//       <Text style={{fontSize:30,}}>Run-Andriod is not working</Text>
//       <Text style={{backgroundColor:'white',fontSize:30,}}>AZAN</Text>
//     </View>
//     <View>
//       <Text style={{backgroundColor:'grey',fontSize:30,}}>
//         Raja G
//       </Text>
//     </View>
//      <Button 
//         title="Submit"
//         onPress={() => alert('All Text Are Shown on Screen')}
//         color='#000'
//       />

//    </View>
//   );
// }
// export default App;

// const App=()=>{
//   return(
//     <View style={ss.mainview}>
//       <View style={ss.viewyellow}>
//         <Text style={ss.txt}>Allah o Akbar</Text>
//       </View>
//       <View style={ss.viewblack}>
//         <Text style={ss.txt2}>Say Darood E Pak</Text>
//       </View>
//       <View style={ss.viewpurple}>
//         <Text style={ss.txt3}>اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ</Text>
//       </View>
//     </View>
    

//   );
// }
// const ss=StyleSheet.create({
//   mainview:{
//     backgroundColor:'pink',
//     flex:1,
//   },
//   viewyellow:{
//     backgroundColor:'yellow',
//     flex:1,
//     margin:30
//   },
//   viewblack:{
//     backgroundColor:'black',
//     flex:1,
//     margin:10
//   },
//   viewpurple:{
//     backgroundColor:'purple',
//     flex:1,
//     margin:30
//   },
//   txt:{
//     padding:80,
//     color:'green',
//     textAlign:'center',
//     fontFamily:'bold',
//     fontSize:20
//   },
//   txt2:{
//     padding:80,
//     color:'green',
//     textAlign:'center',
//     fontFamily:'bold',
//     fontSize:20
//   },
//   txt3:{
//     padding:20,
//     color:'white',
//     textAlign:'center',
//     fontFamily:'bold',
//     fontSize:20
//   }
// });
// export default App;
// import React, { useState } from "react";
// import { View, StyleSheet, Text, Button, Alert } from "react-native";

// const App = () => {
//     const [name, setName] = useState('')
//     const btnPressed = () => {
//         Alert.alert('Btn Clicked', 'Button click ho gya hay')
//         setName('Hussain')
//     }
//     return (
//         <View>
//             <View>
//                 <Text style={ss.txt}>Salam :{name}</Text>
//             </View>
//             <View>
//                 <Button title='Show Name' onPress={btnPressed} />
//             </View>
//         </View>
//     );
// }
// const ss = StyleSheet.create({
//     txt: {
//         fontSize: 50,
//     }
// });
// export default App;

// const App=()=>{
//     const[name,setName]=useState('');
//     const[Cgpa,setCgpa]=useState('');
//     const[Regno,setRegno]=useState('');
//     const[Section,setSection]=useState('');
//     const[student,setStudent]=useState([]);
//     const Add=()=>{
//         let newStudent={
//             name:name,
//             Cgpa:Cgpa,
//             Regno:Regno,
//             Section:Section
//         }
//         setStudent([...student,newStudent])
//         Alert.alert("Student Added Successfully to List")
//         }
//     const find=()=>{
//         let foundStudent=student.find((s)=>s.name==name)
//         if(foundStudent){
//             Alert.alert("Student found in List")
//         }else{
//             Alert.alert("Student not found in list")
//         }
//     }
//     const filter=()=>{
//         let filteredStudents=student.filter((s)=>s.Cgpa>2.5)
//         if(filteredStudents.length>0){
//             Alert.alert("Students with cgpa greater than 2.5 found in list")
//         }else{
//             Alert.alert("No students with cgpa greater than 2.5 found in list")
//         }
    
//     }
//     return(
//         <View style={{flex:1}}>
//             <Text>Name:</Text>
//             <View>
//                 <TextInput style={{margin:20,padding:20,borderWidth:20,borderRadius:20}}
//                 placeholder="Enter Name"
//                 onChangeText={setName}
//                 value={name}/>
//             </View>
//             <Text>Cgpa:</Text>
//             <View>
//                 <TextInput style={{margin:20,padding:20,borderWidth:20,borderRadius:20}}
//                 placeholder="Enter cgpa"
//                 onChangeText={setCgpa}
//                 value={Cgpa}/>
//             </View>
//             <Text>RegNo:</Text>
//             <View>
//                 <TextInput style={{margin:20,padding:20,borderWidth:20,borderRadius:20}}
//                 placeholder="Enter RegNo"
//                 onChangeText={setRegno}
//                 value={Regno}/>
//             </View>
//             <Text>Section:</Text>
//             <View>
//                 <TextInput style={{margin:20,padding:20,borderWidth:20,borderRadius:20}}
//                 placeholder="Enter Section"
//                 onChangeText={setSection}
//                 value={Section}/>
//             </View>
//             <View style={{alignSelf:'center'}}>
//             <Button onPress={Add}
//             title="ADD"
//             />
//             <Button onPress={find}
//             title="Find"
//             />
//             <Button onPress={filter}
//             title="Filter"
//             />
//             </View>

//         </View>
        
        
//     )
// }
// export default App;
                        //RadioButton and Checkbox
// import React, { useState } from "react";
// import { View, Text, Touchable, TouchableOpacity, Alert } from "react-native";
// import { Checkbox, RadioButton } from "react-native-paper";

// const AddEmployee = () => {
//     const [gender, setGender] = useState('Male');
//     const [married, setMarried] = useState(true);
//     const [muslim, setMuslim] = useState(true);
//     return (
//         <View>
//             <View style={{ backgroundColor: 'purple', marginTop: 40, }}>
//                 <Text style={{
//                     fontSize: 35, color: 'white', textAlign: 'center',
//                     padding: 20,
//                 }}> Employee SignUP</Text>
//             </View>
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                 <RadioButton
//                     onPress={() => setGender('Male')}
//                     status={gender == 'Male' ? 'checked' : 'unchecked'}
//                 />
//                 <Text style={{ fontSize: 30, }}> Male</Text>
//             </View>
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                 <RadioButton
//                     onPress={() => setGender('Female')}
//                     status={gender == 'Female' ? 'checked' : 'unchecked'}
//                 />
//                 <Text style={{ fontSize: 30, }}> Female</Text>
//             </View>
//             <TouchableOpacity
//                 onPress={() => Alert.alert(gender)}
//                 style={{
//                     backgroundColor: 'green',
//                     padding: 10,
//                 }}>
//                 <Text style={{ fontSize: 30, color: 'white', textAlign: 'center' }}>
//                     Show Gender
//                 </Text>
//             </TouchableOpacity>
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                 <Checkbox
//                     status={married ? 'checked' : 'unchecked'}
//                     onPress={() => setMarried(!married)}
//                 />
//                 <Text style={{ fontSize: 30, }}> Married</Text>
//             </View>
//             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                 <Checkbox
//                     status={muslim ? 'checked' : 'unchecked'}
//                     onPress={() => setMuslim(!muslim)}
//                 />
//                 <Text style={{ fontSize: 30, }}> Muslim</Text>
//             </View>

//         </View>
//     );
// }
// export default AddEmployee;
                //FlatList
import React, { useState } from "react";
import { Alert, Button, FlatList, Text, TouchableOpacity, View } from "react-native";

const EmpForm = () => {
    const [emp, setEmp] = useState([
        'Amir', 'Zain', 'Ayehsa', 'Zahid', 'Amna'
    ]);

    const [students, setStudents] = useState([
        { regNo: 295, name: 'Usaid', CGPA: 3.3 },
        { regNo: 195, name: 'Abdul', CGPA: 2.7 },
        { regNo: 205, name: 'Kashif', CGPA: 9.0 },
        { regNo: 190, name: 'Ayesha', CGPA: 15.0 },
        { regNo: 285, name: 'Meesum', CGPA: 3.6 },
    ]);

    const delStudents = (reg) => {
        const newData = students.filter(s => s.regNo != reg);
        setStudents(newData)
    }
    const showStudents = ({ item }) => {
        return (
            <View style={{
                borderWidth: 2, borderRadius: 10, margin: 5,
                flexDirection: 'row', flex: 1,
            }}>
                <View style={{ flex: 4, backgroundColor: 'yellow' }}>
                    <Text style={{ fontSize: 30, }}>RegNo:{item.regNo}</Text>
                    <Text style={{ fontSize: 30, }}>Name:{item.name}</Text>
                    <Text style={{ fontSize: 30, }}>CGPA:{item.CGPA}</Text>
                </View>
                <TouchableOpacity
                    style={{
                        flex: 1, backgroundColor: 'red',
                        justifyContent: 'center',
                    }}
                    onPress={() => delStudents(item.regNo)}>
                    <View>
                        <Text style={{
                            color: 'white',
                            textAlign: 'center', fontSize: 25, fontWeight: 'bold'
                        }}>Delete</Text>
                    </View>
                </TouchableOpacity>
            </View>
        );
    }


    const showEmployees = ({ item }) => {
        return (
            <View>
                <Text style={{ fontSize: 30, textAlign: 'center' }}>
                    Name : {item}
                </Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <View style={{
                backgroundColor: 'purple', marginTop: 40,
                padding: 10,
            }}>
                <Text style={{ fontSize: 35, color: 'white', textAlign: 'center' }}> Employe</Text>
            </View>
            <View>
                <FlatList
                    data={students}
                    renderItem={showStudents}
                />
            </View>
        </View>
    );
}
export default EmpForm;

