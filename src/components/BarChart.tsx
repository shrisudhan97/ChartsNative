import React,{ReactElement,useState}from"react";
import{
View,
Text
}from"react-native";
import Svg,{
Rect,
Line,
Text as SvgText
}from"react-native-svg";
import{
mergeNativeStyles
}from"@mendix/pluggable-widgets-tools";
import{
CustomStyle
}from"./CustomStyle";

interface ChartConfig{
chartHeight?:number;
chartLeft?:number;
chartBottom?:number;
chartTop?:number;
barGap?:number;
barWidth?:number;
yAxisLabelGap?:number;
titleY?:number;
labelGap?:number;
}

interface ChartItem{
label:string;
value:number;
color:string;
}

interface ChartData{
title:string;
xAxisTitle?:string;
yAxisTitle?:string;
showGrid?:boolean;
showValues?:boolean;
data:ChartItem[];
}

interface Props{
chartJson:string;
style?:CustomStyle[];
chartConfig?:ChartConfig;
}

const defaultStyle:CustomStyle={
container:{
width:"100%",
height:300,
backgroundColor:"#F1F1F2"
},
title:{
fontSize:20,
fontWeight:"bold",
fontFamily:"Arial",
color:"#222222",
textAlign:"center",
marginBottom:10
},
label:{
fontSize:10,
fontFamily:"Arial",
color:"#777777",
textAlign:"center"
},
axisLabel:{
fontSize:12,
fontFamily:"Arial",
color:"#333333"
},
valueLabel:{
fontSize:11,
fontFamily:"Arial",
color:"#555555"
}
};


export function BarChart({
chartJson,
style,
chartConfig
}:Props):ReactElement{


const styles=mergeNativeStyles(
defaultStyle,
style??[]
);


const[
layout,
setLayout
]=useState({
width:300,
height:300
});


let chart:ChartData;


try{
chart=JSON.parse(chartJson);
}
catch{
return(
<View style={styles.container}>
<Text>
Invalid Chart JSON
</Text>
</View>
);
}


if(!chart.data||chart.data.length===0){
return(
<View style={styles.container}>
<Text>
No Data Available
</Text>
</View>
);
}



const width=layout.width;


const height=
chartConfig?.chartHeight ??
layout.height;


const left=
chartConfig?.chartLeft ??
50;


const top=
chartConfig?.chartTop ??
70;


const bottom=
chartConfig?.chartBottom ??
(height-60);



const graphHeight=
bottom-top;


const graphWidth=
width-left-20;



const maxValue=
Math.max(
...chart.data.map(item=>item.value)
)||1;


const barSpace=
graphWidth/chart.data.length;



const barWidth=
chartConfig?.barWidth ??
Math.min(
35,
barSpace*0.5
);



return(
<View
style={styles.container}
onLayout={
event=>{

const{
width,
height
}=event.nativeEvent.layout;


if(width>0&&height>0){

setLayout({
width,
height
});

}

}
}
>


<Svg
width={width}
height={height}
>


<SvgText
x={width/2}
y={chartConfig?.titleY??35}
fontSize={20}
fontWeight="bold"
fill="#222"
textAnchor="middle"
>
{chart.title}
</SvgText>



{
chart.showGrid!==false &&
[0,1,2,3,4].map(i=>{

const y=
bottom-
(graphHeight/4)*i;


return(
<Line
key={i}
x1={left}
y1={y}
x2={width-20}
y2={y}
stroke="#D9D9D9"
strokeDasharray="4 4"
/>
);

})
}



{
chart.data.map((item,index)=>{


const barHeight=
(item.value/maxValue)
*
graphHeight;


const x=
left+
index*barSpace+
(barSpace-barWidth)/2;


const y=
bottom-barHeight;



return(
<React.Fragment
key={index}
>


{
chart.showValues!==false&&
(
<SvgText
x={x+barWidth/2}
y={y-8}
fontSize={11}
fill="#555"
textAnchor="middle"
>
{item.value}
</SvgText>
)
}



<Rect
x={x}
y={y}
width={barWidth}
height={barHeight}
fill={item.color}
rx={5}
/>



<SvgText
x={x+barWidth/2}
y={bottom+18}
fontSize={10}
fill="#777"
textAnchor="middle"
>
{item.label}
</SvgText>



</React.Fragment>
);

})
}




{
chart.xAxisTitle &&
(
<SvgText
x={width/2}
y={height-10}
fontSize={12}
fill="#333"
textAnchor="middle"
>
{chart.xAxisTitle}
</SvgText>
)
}



{
chart.yAxisTitle &&
(
<SvgText
x={15}
y={height/2}
fontSize={12}
fill="#333"
textAnchor="middle"
transform={
`rotate(-90 15 ${height/2})`
}
>
{chart.yAxisTitle}
</SvgText>
)
}



</Svg>


</View>
);

}