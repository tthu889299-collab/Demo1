// 
import { Text,Button, View,Switch,ImageBackground } from "react-native";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set,onValue } from "firebase/database";
import React, {useState, useEffect} from 'react';
import Speedometer, {Background,Arc,Needle,Progress,Marks,Indicator,} from 'react-native-cool-speedometer';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfDw1CK4JSRl2hWRCmSAird35SQuUizac",
  authDomain: "donga2025-40132.firebaseapp.com",
  databaseURL: "https://donga2025-40132-default-rtdb.firebaseio.com",
  projectId: "donga2025-40132",
  storageBucket: "donga2025-40132.firebasestorage.app",
  messagingSenderId: "803044515182",
  appId: "1:803044515182:web:f38ae75aed3fceae8f757f",
  measurementId: "G-1GVQ72LN4C"
};
let textView = null;
let textView1=null;
let texxt=null;
// Initialize Firebase
const app = initializeApp(firebaseConfig);// cấu hình database
const db = getDatabase()// lấy dữ liệu theo thời gian thực reatime database

export default function Index() {
  let giatri;// nó thay đổi khi bất khi nào
  const [bienhientai,biencapnhat] = useState(0); 
  const [doam,dulieu_doam_ra_ngoai]=useState(0);// const[biến a,biến để cập nhật giá trị biến a]=useState(giá trị ban đầu)
  const [nhiet_do_ra_ngoai,dulieu_nhietdo_rangoai]=useState(0);
  const [maunutbam,setmaunutra]=useState("#FF3333");
  const [chunutbam,setchunutbam]=useState("NÚT BẬT TẮT")
  const [trangthaiden,trangthaidenlayra]=useState(0);
  const [den,getden]=useState(0);
  const [texxt, settexxt] = useState("TẮT");
  useEffect(() => {doimau();},[trangthaiden]);// thay đổi khi duliura ngoaithay đoi
  useEffect(() => {doctrangthaiden();},[]);
  useEffect(() => {docdulieu();},[]);// chỉ chạy 1 lần khi bật lên và không có dữ kiệu thay đổi phía sau
  useEffect(() => {docdulieu1();},[]);
  useEffect(() => {doichu();},[trangthaiden]);
  useEffect(() => {doichu();},[den]);

  if (nhiet_do_ra_ngoai > 180){
     giatri = nhiet_do_ra_ngoai + 50

  }
  else {
    giatri = 180
  }
  function doichu(){
  if (trangthaiden===0 || den === 0){    settexxt("TẮT ")}
  if (trangthaiden===1 || den === 1){    settexxt("BẬT")}

  }
  function batden1() {
    const db = getDatabase();
    trangthaidenlayra(1);
    set(ref(db, 'phongngu/bongden'), { trangthai: 1});
    setchunutbam("NHẤN ĐỂ TẮT")
  }
  function doimau(){
    if (trangthaiden===0){setmaunutra ("#a11eadff");}
    if (trangthaiden===1){setmaunutra ("#ae4bc7ff");}
    
  }
  

  function tatden1() {
    const db = getDatabase();
    trangthaidenlayra(0);
    setchunutbam("NHẤN ĐỂ BẬT")

    set(ref(db, 'phongngu/bongden'), { trangthai: 0});
  }// ref(giá trị từ database,đường dẫn):tạo đường dẫn tới dữ liệu
  // set(ref(giá trị từ database,đường dẫn),dữ liệu):ghi đè lên dữ liệu đường dẫn đó
  function on_off(){
    const db = getDatabase();
    if(trangthaiden===0){set(ref(db, 'phongngu/bongden'), { trangthai: 1});
    trangthaidenlayra(1);
    // setmaunutra ("#808000");
    setchunutbam("NHẤN ĐỂ TẮT")

  }
    else if(trangthaiden===1){set(ref(db, 'phongngu/bongden' ), { trangthai: 0});
    trangthaidenlayra(0);
    // setmaunutra ("#FF3333");
    setchunutbam("NHẤN ĐỂ BẬT")
  }
  }
   function toggleSwitch() {
    const newState = !bienhientai; // Đảo ngược trạng thái
    biencapnhat(newState); // Cập nhật state
  
    // Ghi trạng thái mới vào Firebase
    set(ref(db, 'phongngu/bongden'), { trangthai: newState ? 1 : 0 });
  };
  

  function docdulieu() {
    const db = getDatabase();
    onValue(ref(db, 'phongngu/nhietdo'), (snapshot) =>{
      const data_layduoc = snapshot.val();
      dulieu_nhietdo_rangoai(data_layduoc);
    });
  }
   function docdulieu1(){
    const db = getDatabase();
    onValue(ref(db, 'phongngu/doam'), (snapshot) =>{
      const data_layduoc = snapshot.val();
      dulieu_doam_ra_ngoai(data_layduoc);

   });
  }
   function doctrangthaiden(){
    const db = getDatabase();
    onValue(ref(db, 'phongngu/bongden/trangthai'), (snapshot) =>{
      const data_layduoc = snapshot.val();
      getden(data_layduoc);

   });
  }
  

  // // function doc(){
  // //   const db = getDatabase();
  // //   onValue(ref(db,'phongngu/nhiedo'), (snapshot) =>{
  // //     const data_layduoc = snapshot.val();
  // //     dulieu_nhietdo_rangoai(data_layduoc.phongngu.nhietdo);
  // //   });
  // }
  function guidulieu() {
    const db = getDatabase();
    set(ref(db, 'tien'), { 'giá trị': 7});
  }
if (nhiet_do_ra_ngoai > 30) {
  textView1 = <Text 
  style={{
    color: 'white',
    borderWidth: 2,         // độ dày khung
    borderColor: 'black',   // màu khung
    borderRadius: 8,        // bo góc khung (tùy chọn)
    padding: 8,             // khoảng cách giữa chữ và khung
    textAlign: 'center',    // căn giữa chữ (tùy chọn)
    backgroundColor: 'red',
  }}
>
  NHIỆT ĐỘ QUÁ CAO
</Text>
} else {
  textView1 = <Text 
  style={{
    color: 'white',
    borderWidth: 2,         // độ dày khung
    borderColor: 'black',   // màu khung
    borderRadius: 8,        // bo góc khung (tùy chọn)
    padding: 8,             // khoảng cách giữa chữ và khung
    textAlign: 'center',    // căn giữa chữ (tùy chọn)
    backgroundColor: 'green',
  }}
>
  NHIỆT ĐỘ
</Text>
}
if (doam > 30) {
  textView = <Text 
  style={{
    color: 'white',
    borderWidth: 2,         // độ dày khung
    borderColor: 'black',   // màu khung
    borderRadius: 8,        // bo góc khung (tùy chọn)
    padding: 8,             // khoảng cách giữa chữ và khung
    textAlign: 'center',    // căn giữa chữ (tùy chọn)
    backgroundColor: 'red',
  }}
>
  ĐỘ ẨM QUÁ CAO
</Text>
} else {
  textView = <Text 
  style={{
    color: 'white',
    borderWidth: 2,         // độ dày khung
    borderColor: 'black',   // màu khung
    borderRadius: 8,        // bo góc khung (tùy chọn)
    padding: 8,             // khoảng cách giữa chữ và khung
    textAlign: 'center',    // căn giữa chữ (tùy chọn)
    backgroundColor: 'green',
  }}
>
  ĐỘ ẨM 
</Text>
}


  return (
    <ImageBackground
    source={require('./anhmoi.jpg')} 
    resizeMode="cover"
    style={{
      flex: 1,   
      width: '100%',   // full chiều ngang
      height: '100%',  // full chiều dọc
      justifyContent: 'center',
      alignItems: 'center',
    }}
  >
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      
      }}
    >
      
<Speedometer
  value={nhiet_do_ra_ngoai}
  fontFamily='squada-one'
  
  max={giatri}
>
  <Background />
  <Arc/>
  <Needle/>
  <Progress/>
  <Marks
   step={10}/>
  <Indicator/>
</Speedometer>
{textView1}
<Speedometer
  value={doam}
  fontFamily='squada-one'
  
  max={giatri}
>
  <Background />
  <Arc/>
  <Needle/>
  <Progress/>
  <Marks
   step={10}/>
  <Indicator/>
</Speedometer>
{textView}

{/* <Button
   onPress={batden1}
   title= " nút bấm bật đèn "
   color= "#FF0000"
   />
      <Button
   onPress={tatden1}
   title= " nút bấm tắt đèn "
   color= "#FF0000"
   /> */}
   <Text 
   style={{color:'white',}}> TRẠNG THÁI  </Text>
    {/* {texxt} */}
    <Text style={{
  color: den === 1 ? 'lime' : 'red',
  fontSize: 24,
  fontWeight: 'bold',
}}>
  {den === 1 ? 'BẬT' : 'TẮT'}
</Text>

     <Button
   onPress={on_off}
   title= {chunutbam}
   color = {maunutbam}
   />
   
       {/* <Text>Trạng thái: {trangthaiden ? "bật" : "tắt"}</Text> */}


      {/* <Switch
        trackColor={{ false: "#767577", true: "#81b0ff" }} // Màu khi tắt & bật
        thumbColor={bienhientai ? "#f5dd4b" : "#f4f3f4"} // Màu nút gạt
        ios_backgroundColor="#3e3e3e" // Màu nền trên iOS khi tắt
        onValueChange={toggleSwitch} // Hàm gọi khi bật/tắt
        value={bienhientai} // Giá trị hiện tại của switch
      /> */}
   

    </View>
    </ImageBackground>
  );
}
