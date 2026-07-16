import { ReactElement } from "react";

import { NativeChartProps } from "../typings/NativeChartProps";

import { BarChart } from "./components/BarChart";
import { PieChart } from "./components/PieChart";

import { CustomStyle } from "./components/CustomStyle";


export function NativeChart(
    props: NativeChartProps<CustomStyle>
): ReactElement {


    const chartJson =
        typeof props.chartJson === "string"
            ? props.chartJson
            : props.chartJson?.value ?? "";



    return (

        props.chartType === "pie"

        ?

        <PieChart
            chartJson={chartJson}
            style={props.style}
        />

        :

        <BarChart
            chartJson={chartJson}
            style={props.style}
        />

    );

}