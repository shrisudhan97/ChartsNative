import React,{ReactElement,useEffect,useRef}from"react";
import{
View,
Animated
}from"react-native";

import Svg,{
Path,
Circle,
Text as SvgText,
G
}from"react-native-svg";

import{
mergeNativeStyles
}from"@mendix/pluggable-widgets-tools";

import{
CustomStyle
}from"./CustomStyle";


interface ChartItem{
label:string;
value:number;
color:string;
}


interface ChartData{
title:string;
data:ChartItem[];
}



interface ChartConfig{

chartWidth?:number;

chartHeight?:number;

centerX?:number;

centerY?:number;

radius?:number;

innerRadius?:number;

titleY?:number;

legendY?:number;

legendGap?:number;

}



interface Props{

chartJson:string;

style?:CustomStyle[];

chartConfig?:ChartConfig;

}



const AnimatedG=
Animated.createAnimatedComponent(G);



export function PieChart({

chartJson,

style,

chartConfig

}:Props):ReactElement{



const defaultStyle:CustomStyle={


container:{
width:"100%",
height:350,
backgroundColor:"#FFFFFF",
borderRadius:15,
padding:10,
justifyContent:"center",
alignItems:"center"
},


title:{
fontSize:22,
fontWeight:"bold",
color:"#222",
textAlign:"center",
fontFamily:"System"
},


label:{
fontSize:14,
color:"#555",
fontFamily:"System"
},


axisLabel:{
fontSize:12,
color:"#333",
fontFamily:"System"
},


valueLabel:{
fontSize:12,
color:"#555",
fontFamily:"System"
}


};



const styles=
mergeNativeStyles(
defaultStyle,
style??[]
);



let chart:ChartData;


try{

chart=JSON.parse(chartJson);

}

catch{

return(
<View style={styles.container}/>
);

}



const rotation=
useRef(
new Animated.Value(0)
).current;



useEffect(()=>{


rotation.setValue(0);


Animated.timing(

rotation,

{

toValue:360,

duration:2000,

useNativeDriver:false

}

).start();



},[chartJson]);





const rotate=
rotation.interpolate({

inputRange:[0,360],

outputRange:["0deg","360deg"]

});





const width=
chartConfig?.chartWidth ??
380;



const height=
chartConfig?.chartHeight ??
350;



const cx=
chartConfig?.centerX ??
width/2;



const cy=
chartConfig?.centerY ??
160;



const radius=
chartConfig?.radius ??
75;



const innerRadius=
chartConfig?.innerRadius ??
38;



const total=
chart.data.reduce(

(sum,item)=>

sum+item.value,

0

);





function point(
angle:number,
r:number
){


const rad=
(angle-90)
*
Math.PI
/
180;



return{

x:
cx+
r*
Math.cos(rad),


y:
cy+
r*
Math.sin(rad)

};


}





function createArc(

start:number,

end:number

){



const startOuter=
point(start,radius);



const endOuter=
point(end,radius);



const startInner=
point(start,innerRadius);



const endInner=
point(end,innerRadius);




const large=
end-start>180
?
1
:
0;




return`

M ${startOuter.x} ${startOuter.y}

A ${radius} ${radius} 0 ${large} 1 ${endOuter.x} ${endOuter.y}

L ${endInner.x} ${endInner.y}

A ${innerRadius} ${innerRadius} 0 ${large} 0 ${startInner.x} ${startInner.y}

Z

`;

}




const legendY=
chartConfig?.legendY ??
height-30;



const legendGap=
chartConfig?.legendGap ??
120;





return(


<View
style={styles.container}
>



<Svg

width={width}

height={height}

>



<SvgText

x={width/2}

y={
chartConfig?.titleY ??
35
}

fontSize={styles.title.fontSize}

fontWeight={styles.title.fontWeight}

fill={styles.title.color}

textAnchor="middle"

>

{chart.title}

</SvgText>






<AnimatedG

transform={[

{
translateX:cx
},

{
translateY:cy
},

{
rotate:rotate
},

{
translateX:-cx
},

{
translateY:-cy
}

]}

>


{

chart.data.map(

(item,index)=>{


const start=

chart.data

.slice(0,index)

.reduce(

(sum,x)=>

sum+

(x.value/total)*360,

0

);



const end=

start+

(item.value/total)*360;




return(

<Path

key={index}

d={
createArc(
start,
end
)
}

fill={item.color}

stroke="#FFFFFF"

strokeWidth={2}

/>

);


}

)

}





<Circle

cx={cx}

cy={cy}

r={innerRadius}

fill="#FFFFFF"

/>



</AnimatedG>







<G>



{

chart.data.map(

(item,index)=>(


<React.Fragment

key={index}

>



<Circle


cx={
50+
(index*legendGap)
}


cy={legendY}

r={6}

fill={item.color}


/>



<SvgText


x={
65+
(index*legendGap)
}


y={legendY+5}

fontSize={14}

fill="#555"


>

{item.label}

</SvgText>



</React.Fragment>


)

)


}



</G>




</Svg>



</View>


);


}