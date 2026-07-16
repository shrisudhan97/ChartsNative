import { Style } from "@mendix/pluggable-widgets-tools";
import { ViewStyle,TextStyle } from "react-native";

export interface CustomStyle extends Style{
    container:ViewStyle;
    title:TextStyle;
    label:TextStyle;
    axisLabel:TextStyle;
    valueLabel:TextStyle;
}