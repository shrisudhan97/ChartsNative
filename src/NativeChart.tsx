import { ReactElement } from "react";

import { NativeChartProps } from "../typings/NativeChartProps";
import { BarChart } from "./components/BarChart";

import { CustomStyle } from "./components/CustomStyle";

export function NativeChart(props: NativeChartProps<CustomStyle>): ReactElement {
    const chartJson =
        typeof props.chartJson === "string"
            ? props.chartJson
            : props.chartJson?.value ?? "";

    return (
        <BarChart
            chartJson={chartJson}
            style={props.style}
        />
    );
}