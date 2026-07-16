/**
 * This file was generated from NativeChart.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { EditableValue } from "mendix";
import { CSSProperties } from "react";

export type ChartTypeEnum = "bar" | "pie";

export interface NativeChartProps<Style> {
    name: string;
    style: Style[];
    chartJson: EditableValue<string>;
    chartType: ChartTypeEnum;
    title: string;
}

export interface NativeChartPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    chartJson: string;
    chartType: ChartTypeEnum;
    title: string;
}
